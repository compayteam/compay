import React from 'react';
import {
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Provider, useDispatch } from 'react-redux';
import BottomNavigationBar from './src/components/BottomNavigationBar';
import QrSecondFactorPanel from './src/components/QrSecondFactorPanel';
import TopHeroHeader from './src/components/TopHeroHeader';
import { HomeCardsContent } from './src/screens/HomeScreen';
import PaymentHistoryScreen from './src/screens/PaymentHistoryScreen';
import { QrCardsContent } from './src/screens/QrScreen';
import LoginScreen from './src/screens/LoginScreen';
import FirstLoginFlowScreen from './src/screens/FirstLoginFlowScreen';
import CardRegistrationScreen from './src/screens/CardRegistrationScreen';
import { store } from './src/store';
import { useAppSelector } from './src/store/hooks';
import { getPaymentHistory, TransactionItem } from './src/services/paymentApi';
import { cardRegistered } from './src/store/slices/authSlice';


// [TODO: JWT 구현 후] paymentHistory 등 각 화면에 employeeId 대신 토큰 사용
type AppScreen = 'home' | 'qr' | 'paymentHistory';

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <RootNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}

function RootNavigator() {
  const { isAuthenticated, isFirstLogin, hasRegisteredCard } = useAppSelector(state => state.auth);
  const dispatch = useDispatch();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  if (isFirstLogin) {
    return <FirstLoginFlowScreen />;
  }

  if (!hasRegisteredCard) {
    return <CardRegistrationScreen onSuccess={() => dispatch(cardRegistered())} />;
  }

  return <AppContent />;
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const [currentScreen, setCurrentScreen] = React.useState<AppScreen>('home');
  const [targetScreen, setTargetScreen] = React.useState<AppScreen>('home');
  const [hasUnreadNotification, setHasUnreadNotification] =
    React.useState(true);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const [isSecondFactorVisible, setIsSecondFactorVisible] =
    React.useState(false);
  const [paymentAuthToken, setPaymentAuthToken] = React.useState('');
  const transitionValue = React.useRef(new Animated.Value(0)).current;
  // 결제 내역 화면 전환용 독립 Animated.Value (0=숨김, 1=표시)
  // paymentHistory 화면은 home↔qr 전환 시스템과 별개로 동작합니다.
  const payHistoryValue = React.useRef(new Animated.Value(0)).current;

  // [TODO: JWT 구현 후] employeeId를 토큰에서 추출
  const EMPLOYEE_ID = 1;
  // 앱 로드 시 결제 내역 pre-fetch (홈 미리보기 + 전체보기 즉시 표시용)
  const [prefetchedTransactions, setPrefetchedTransactions] = React.useState<TransactionItem[]>([]);
  React.useEffect(() => {
    getPaymentHistory({ employeeId: EMPLOYEE_ID, page: 0, size: 50 })
      .then(res => setPrefetchedTransactions(res.content))
      .catch(() => {}); // 홈 화면에 영향 없도록 에러 무시
  }, []);

  const toggleNotification = React.useCallback(() => {
    setHasUnreadNotification(prev => !prev);
  }, []);

  const animateToScreen = React.useCallback(
    (target: AppScreen) => {
      if (isTransitioning || target === currentScreen) {
        return;
      }

      setTargetScreen(target);
      setIsTransitioning(true);

      // paymentHistory 전환은 애니메이션 없이 즐시 표시 (데이터 프리페치 됩뫀)
      if (target === 'paymentHistory' || currentScreen === 'paymentHistory') {
        setCurrentScreen(target);
        setTargetScreen(target);
        setIsTransitioning(false);
        return;
      }

      // home ↔ qr 전환 (기존 로직 유지)
      Animated.timing(transitionValue, {
        toValue: target === 'qr' ? 1 : 0,
        duration: 620,
        easing: Easing.bezier(0.22, 0.72, 0.18, 1),
        useNativeDriver: true,
      }).start(() => {
        setCurrentScreen(target);
        setIsTransitioning(false);
      });
    },
    [currentScreen, isTransitioning, transitionValue],
  );

  const isQrVisualActive = isTransitioning
    ? targetScreen === 'qr'
    : currentScreen === 'qr';

  const openSecondFactor = React.useCallback(() => {
    if (isTransitioning) {
      return;
    }

    setIsSecondFactorVisible(true);
  }, [isTransitioning]);

  const closeSecondFactor = React.useCallback(() => {
    setIsSecondFactorVisible(false);
  }, []);

  const handleSecondFactorSuccess = React.useCallback((token: string) => {
    setPaymentAuthToken(token);
    setIsSecondFactorVisible(false);
    // 패널이 내려가는 애니메이션(약 180ms) 이후 QR 전환 시작
    setTimeout(() => {
      animateToScreen('qr');
    }, 190);
  }, [animateToScreen]);

  const orbitPivotY = screenHeight * 0.44;

  const homeAnimatedStyle = {
    transform: [
      {
        perspective: 1200,
      },
      {
        translateY: transitionValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, orbitPivotY],
        }),
      },
      {
        rotate: transitionValue.interpolate({
          inputRange: [0, 0.45, 0.8, 1],
          outputRange: ['0deg', '-9deg', '-22deg', '-30deg'],
        }),
      },
      {
        rotateX: transitionValue.interpolate({
          inputRange: [0, 0.55, 1],
          outputRange: ['0deg', '7deg', '13deg'],
        }),
      },
      {
        translateY: transitionValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -orbitPivotY],
        }),
      },
      {
        translateX: transitionValue.interpolate({
          inputRange: [0, 0.45, 0.8, 1],
          outputRange: [
            0,
            -screenWidth * 0.2,
            -screenWidth * 0.56,
            -screenWidth * 0.92,
          ],
        }),
      },
      {
        translateY: transitionValue.interpolate({
          inputRange: [0, 0.45, 0.8, 1],
          outputRange: [
            0,
            screenHeight * 0.08,
            screenHeight * 0.66,
            screenHeight * 1.12,
          ],
        }),
      },
      {
        scale: transitionValue.interpolate({
          inputRange: [0, 0.8, 1],
          outputRange: [1, 0.94, 0.88],
        }),
      },
    ],
    borderRadius: transitionValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 38],
    }),
    opacity: transitionValue.interpolate({
      inputRange: [0, 0.72, 1],
      outputRange: [1, 0.3, 0],
    }),
  };

  const qrAnimatedStyle = {
    transform: [
      {
        perspective: 1200,
      },
      {
        translateY: transitionValue.interpolate({
          inputRange: [0, 1],
          outputRange: [orbitPivotY, 0],
        }),
      },
      {
        rotate: transitionValue.interpolate({
          inputRange: [0, 0.35, 0.72, 1],
          outputRange: ['26deg', '14deg', '4deg', '0deg'],
        }),
      },
      {
        rotateX: transitionValue.interpolate({
          inputRange: [0, 0.6, 1],
          outputRange: ['-14deg', '-6deg', '0deg'],
        }),
      },
      {
        translateY: transitionValue.interpolate({
          inputRange: [0, 1],
          outputRange: [-orbitPivotY, 0],
        }),
      },
      {
        translateX: transitionValue.interpolate({
          inputRange: [0, 0.35, 0.72, 1],
          outputRange: [
            screenWidth * 1.02,
            screenWidth * 0.58,
            screenWidth * 0.2,
            0,
          ],
        }),
      },
      {
        translateY: transitionValue.interpolate({
          inputRange: [0, 0.35, 0.72, 1],
          outputRange: [
            screenHeight * 0.7,
            screenHeight * 0.34,
            screenHeight * 0.1,
            0,
          ],
        }),
      },
      {
        scale: transitionValue.interpolate({
          inputRange: [0, 0.72, 1],
          outputRange: [0.86, 0.95, 1],
        }),
      },
    ],
    borderRadius: transitionValue.interpolate({
      inputRange: [0, 1],
      outputRange: [40, 0],
    }),
  };

  return (
    <View style={styles.stage}>
      <StatusBar barStyle="light-content" backgroundColor="#4182FE" />

      <TopHeroHeader
        safeTopInset={safeAreaInsets.top}
        hasUnreadNotification={hasUnreadNotification}
        onPressNotification={toggleNotification}
      />

      <View style={styles.contentStage}>
        <Animated.View
          pointerEvents={currentScreen === 'home' && !isTransitioning ? 'auto' : 'none'}
          style={[styles.contentLayer, homeAnimatedStyle]}
        >
          <HomeCardsContent
            onPressAllView={() => animateToScreen('paymentHistory')}
            recentTransactions={prefetchedTransactions}
          />
        </Animated.View>

        <Animated.View
          pointerEvents={currentScreen === 'qr' && !isTransitioning ? 'auto' : 'none'}
          style={[styles.contentLayer, qrAnimatedStyle]}
        >
          <QrCardsContent 
            paymentAuthToken={paymentAuthToken} 
            onRefresh={openSecondFactor}
          />
        </Animated.View>
      </View>

      <BottomNavigationBar
        activeTab={isQrVisualActive ? 'none' : 'home'}
        qrActive={isQrVisualActive}
        qrTransitionValue={transitionValue}
        onPressHome={() => {
          if (isSecondFactorVisible) {
            closeSecondFactor();
            return;
          }

          animateToScreen('home');
        }}
        onPressScan={() => {
          if (isSecondFactorVisible) {
            return;
          }

          if (currentScreen === 'home') {
            openSecondFactor();
            return;
          }

          animateToScreen('home');
        }}
      />

      <QrSecondFactorPanel
        visible={isSecondFactorVisible}
        onClose={closeSecondFactor}
        onSuccess={handleSecondFactorSuccess}
      />

      {/* 결제 내역 화면: 데이터 프리페치되므로 애니 없이 즉시 표시 */}
      {currentScreen === 'paymentHistory' && (
        <View
          style={styles.fullScreenOverlay}
        >
          <PaymentHistoryScreen
            employeeId={EMPLOYEE_ID} // [TODO: JWT 구현 후 제거]
            prefetchedData={prefetchedTransactions}
            onPressHome={() => animateToScreen('home')}
            onPressScan={() => {
              animateToScreen('home');
              setTimeout(() => openSecondFactor(), 400);
            }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    backgroundColor: '#EEEEEE',
  },
  contentStage: {
    flex: 1,
    position: 'relative',
  },
  contentLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  // 결제 내역 화면 전체 오버레이 (헤더/네비 포함 전체화면을 덮음)
  fullScreenOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
    backgroundColor: '#EEEEEE',
  },
});
