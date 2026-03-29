import React from 'react';
import {
  Animated,
  Easing,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
  Alert,
  ActivityIndicator,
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
import { getPaymentHistory, TransactionItem, getPendingAuthPayment, approvePayment, rejectPayment } from './src/services/paymentApi';
import { cardRegistered } from './src/store/slices/authSlice';
import MyPageScreen from './src/screens/MyPageScreen';


import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginSuccess, setBiometricEnabled } from './src/store/slices/authSlice';
import axiosInstance, { TokenStore } from './src/api/axiosInstance';

// [TODO: JWT 구현 후] paymentHistory 등 각 화면에 employeeId 대신 토큰 사용
type AppScreen = 'home' | 'qr' | 'paymentHistory' | 'mypage';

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
  const [isAutoLoginLoading, setIsAutoLoginLoading] = React.useState(true);

  React.useEffect(() => {
    const checkAutoLogin = async () => {
      try {
        const token = await AsyncStorage.getItem('accessToken');
        if (token && !isAuthenticated) {
          // 토큰이 있으면 유저 정보 조회
          const response = await axiosInstance.get('/auth/me');
          const result = response.data.data;
          TokenStore.accessToken = result.accessToken;
          
          dispatch(
            loginSuccess({
              employeeId: result.employee.employeeId.toString(),
              loginId: result.employee.loginId,
              name: result.employee.name,
              accessToken: result.accessToken,
              isFirstLogin: result.employee.isFirstLogin,
              hasRegisteredCard: result.employee.hasRegisteredCard,
              companyName: result.employee.companyName,
              departmentName: result.employee.departmentName,
            })
          );

          const bioEnabled = await AsyncStorage.getItem('isBiometricEnabled');
          if (bioEnabled === 'true') {
            dispatch(setBiometricEnabled(true));
          } else if (bioEnabled === 'false') {
            dispatch(setBiometricEnabled(false));
          }
        }
      } catch (error) {
        console.log('Auto-login failed or no token found');
        try {
          await AsyncStorage.removeItem('accessToken');
        } catch (e) {
          // Native module not linked yet
        }
      } finally {
        setIsAutoLoginLoading(false);
      }
    };
    checkAutoLogin();
  }, [dispatch, isAuthenticated]);

  if (isAutoLoginLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator size="large" color="#4182FE" />
      </View>
    );
  }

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
  const { isAuthenticated, employeeId: storedEmployeeId, name } = useAppSelector(state => state.auth);
  const employeeId = Number(storedEmployeeId) || 1;
  const [currentScreen, setCurrentScreen] = React.useState<AppScreen>('home');
  const [targetScreen, setTargetScreen] = React.useState<AppScreen>('home');
  const [hasUnreadNotification, setHasUnreadNotification] =
    React.useState(true);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const [isSecondFactorVisible, setIsSecondFactorVisible] =
    React.useState(false);
  const [paymentAuthToken, setPaymentAuthToken] = React.useState('');
  const transitionValue = React.useRef(new Animated.Value(0)).current;
  // 마이페이지 전환용 애니메이션 (0=홈, 1=마이페이지)
  const mypageValue = React.useRef(new Animated.Value(0)).current;
  // QR 진입 방향 (0: 오른쪽에서 진입 - 홈에서 올 때, 1: 왼쪽에서 진입 - 마이페이지에서 올 때)
  const qrDirectionValue = React.useRef(new Animated.Value(0)).current;
  // QR 발급 전 화면 기억 ('home' | 'mypage')
  const previousBaseScreen = React.useRef<AppScreen>('home');
  // 결제 내역 화면 전환용 독립 Animated.Value (0=숨김, 1=표시)
  const payHistoryValue = React.useRef(new Animated.Value(0)).current;

  // 앱 로드 시 결제 내역 pre-fetch (홈 미리보기 + 전체보기 즉시 표시용)
  const [prefetchedTransactions, setPrefetchedTransactions] = React.useState<TransactionItem[]>([]);
  
  const refreshTransactions = React.useCallback(() => {
    getPaymentHistory({ page: 0, size: 50 })
      .then(res => setPrefetchedTransactions(res.content))
      .catch(() => { }); // 홈 화면에 영향 없도록 에러 무시
  }, [employeeId]);

  // 초기 및 홈 화면 진입 시 최신화
  React.useEffect(() => {
    if (currentScreen === 'home') {
      refreshTransactions();
    }
  }, [currentScreen, refreshTransactions]);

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

      // paymentHistory 전환은 애니메이션 없이 즉시 표시
      if (target === 'paymentHistory' || currentScreen === 'paymentHistory') {
        setCurrentScreen(target);
        setTargetScreen(target);
        setIsTransitioning(false);
        return;
      }

      const animations = [];

      // 1. 오빗(Orbit) 애니메이션 결정: QR 화면으로 가거나 QR에서 나올 때
      if (target === 'qr') {
        // QR로 갈 때 이전 화면 기억 및 방향 설정
        previousBaseScreen.current = currentScreen;
        qrDirectionValue.setValue(currentScreen === 'mypage' ? 1 : 0);

        animations.push(
          Animated.timing(transitionValue, {
            toValue: 1,
            duration: 620,
            easing: Easing.bezier(0.22, 0.72, 0.18, 1),
            useNativeDriver: true,
          })
        );
      } else if (currentScreen === 'qr') {
        // QR에서 나올 때 오빗 복구
        animations.push(
          Animated.timing(transitionValue, {
            toValue: 0,
            duration: 620,
            easing: Easing.bezier(0.22, 0.72, 0.18, 1),
            useNativeDriver: true,
          })
        );
      }

      // 2. 수직 슬라이드 애니메이션 결정: 마이페이지 <-> 홈 직접 전환 시
      // 또는 QR에서 나올 때 원래 화면(home 또는 mypage)으로 돌아가기 위해 mypageValue 조정
      if (target === 'mypage') {
        animations.push(
          Animated.timing(mypageValue, {
            toValue: 1,
            duration: 500,
            easing: Easing.bezier(0.22, 0.72, 0.18, 1),
            useNativeDriver: true,
          })
        );
      } else if (target === 'home') {
        animations.push(
          Animated.timing(mypageValue, {
            toValue: 0,
            duration: 500,
            easing: Easing.bezier(0.22, 0.72, 0.18, 1),
            useNativeDriver: true,
          })
        );
      }

      if (animations.length > 0) {
        Animated.parallel(animations).start(() => {
          setCurrentScreen(target);
          setIsTransitioning(false);
        });
      } else {
        setCurrentScreen(target);
        setIsTransitioning(false);
      }
    },
    [currentScreen, isTransitioning, transitionValue, mypageValue, qrDirectionValue],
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

  const handleSecondFactorSuccess = React.useCallback(async (token: string) => {
    setIsSecondFactorVisible(false);

    // [기본 분기] 패널이 내려가는 애니메이션(약 180ms) 이후 QR 전환 시작
    setPaymentAuthToken(token);
    setTimeout(() => {
      animateToScreen('qr');
    }, 190);
  }, [animateToScreen, employeeId]);

  const handleFdsLimitExceeded = React.useCallback(async () => {
    setIsSecondFactorVisible(false);
  }, []);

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

  // 마이페이지 전용 오빗 애니메이션 (홈과 반대 방향인 오른쪽으로 욺직임)
  const mypageOrbitStyle = {
    transform: [
      { perspective: 1200 },
      {
        translateY: transitionValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, orbitPivotY],
        }),
      },
      {
        rotate: transitionValue.interpolate({
          inputRange: [0, 0.45, 0.8, 1],
          outputRange: ['0deg', '9deg', '22deg', '30deg'], // 거울 반사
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
            screenWidth * 0.2, // 오른쪽으로 이동
            screenWidth * 0.56,
            screenWidth * 0.92,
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
        rotate: Animated.multiply(
          transitionValue.interpolate({
            inputRange: [0, 0.35, 0.72, 1],
            outputRange: [26, 14, 4, 0], // 숫자로 변경
          }),
          qrDirectionValue.interpolate({
            inputRange: [0, 1],
            outputRange: [1, -1],
          })
        ).interpolate({
          inputRange: [-360, 360],
          outputRange: ['-360deg', '360deg'],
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
        translateX: Animated.multiply(
          transitionValue.interpolate({
            inputRange: [0, 0.35, 0.72, 1],
            outputRange: [
              screenWidth * 1.02,
              screenWidth * 0.58,
              screenWidth * 0.2,
              0,
            ],
          }),
          qrDirectionValue.interpolate({
            inputRange: [0, 1],
            outputRange: [1, -1], // 마이페이지에서 올 때는 왼쪽에서 진입
          })
        ),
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

  // 홈/QR 카드 뭉치가 마이페이지 열릴 때 아래로 내려가는 스타일
  const mainCardsSlideStyle = {
    transform: [
      {
        translateY: mypageValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, screenHeight],
        }),
      },
    ],
  };

  // 마이페이지 카드가 아래에서 올라오는 스타일
  const mypageCardsSlideStyle = {
    transform: [
      {
        translateY: mypageValue.interpolate({
          inputRange: [0, 1],
          outputRange: [screenHeight, 0],
        }),
      },
    ],
  };

  return (
    <View style={styles.stage}>
      <StatusBar barStyle="light-content" backgroundColor="#4182FE" />

      <View style={{ height: 170, overflow: 'visible', zIndex: 0 }}>
        <TopHeroHeader
          safeTopInset={safeAreaInsets.top}
          userName={name}
          hasUnreadNotification={hasUnreadNotification}
          onPressNotification={toggleNotification}
        />
      </View>

      <View style={styles.contentStage}>
        {/* 홈 카드: (수직 슬라이드 레이어 안에 왼쪽 오빗 레이어) */}
        <Animated.View style={[styles.contentLayer, mainCardsSlideStyle, currentScreen === 'home' && { zIndex: 1 }]}>
          <Animated.View
            pointerEvents={currentScreen === 'home' && !isTransitioning ? 'auto' : 'none'}
            style={[styles.contentLayer, homeAnimatedStyle]}
          >
            <HomeCardsContent
              isActive={currentScreen === 'home'}
              onPressAllView={() => animateToScreen('paymentHistory')}
              recentTransactions={prefetchedTransactions}
            />
          </Animated.View>
        </Animated.View>

        {/* 마이페이지 카드: (수직 슬라이드 레이어 안에 오른쪽 오빗 레이어) */}
        <Animated.View style={[styles.contentLayer, mypageCardsSlideStyle]}>
          <Animated.View
            pointerEvents={currentScreen === 'mypage' && !isTransitioning ? 'auto' : 'none'}
            style={[styles.contentLayer, mypageOrbitStyle]}
          >
            <View style={styles.myPageCardWrapper}>
              <MyPageScreen />
            </View>
          </Animated.View>
        </Animated.View>

        {/* QR 레이어: (왼쪽/오른쪽 거울형 Orbit 진입) */}
        <Animated.View
          pointerEvents={currentScreen === 'qr' && !isTransitioning ? 'auto' : 'none'}
          style={[styles.contentLayer, qrAnimatedStyle]}
        >
          <QrCardsContent
            isActive={currentScreen === 'qr'}
            paymentAuthToken={paymentAuthToken}
            onRefresh={openSecondFactor}
          />
        </Animated.View>
      </View>

      <BottomNavigationBar
        activeTab={isQrVisualActive ? 'none' : (currentScreen === 'mypage' ? 'mypage' : 'home')}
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

          // QR 화면(중앙)에서 X를 누르면 이전 베이스 화면으로 복귀
          if (currentScreen === 'qr') {
            animateToScreen(previousBaseScreen.current);
            return;
          }

          if (currentScreen === 'home' || currentScreen === 'mypage') {
            openSecondFactor();
            return;
          }

          animateToScreen('home');
        }}
        onPressMypage={() => animateToScreen('mypage')}
      />

      <QrSecondFactorPanel
        visible={isSecondFactorVisible}
        onClose={closeSecondFactor}
        onSuccess={handleSecondFactorSuccess}
        onLimitExceeded={handleFdsLimitExceeded}
      />

      {/* 결제 내역 화면: 데이터 프리페치되므로 애니 없이 즉시 표시 */}
      {currentScreen === 'paymentHistory' && (
        <View
          style={styles.fullScreenOverlay}
        >
          <PaymentHistoryScreen
            employeeId={employeeId} // [TODO: JWT 구현 후 제거]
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
  myPageCardWrapper: {
    flex: 1,
    marginTop: 10,
    marginHorizontal: 16,
    marginBottom: 120, // 하단 바 영역
  },
});
