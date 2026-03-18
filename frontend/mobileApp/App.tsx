import React from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { HomeSelectedIcon, MypageIcon, ScanIcon } from './src/assets/icons';
import { store } from './src/store';

type Transaction = {
  id: string;
  merchant: string;
  category: string;
  amount: string;
};

const THEME = {
  compayBlue: '#4182FE',
  compayYellow: '#FFDC16',
  compayWhite: '#FBFBFC',
} as const;

const transactions: Transaction[] = [
  { id: '1', merchant: '(주) 웰스토리', category: '식대', amount: '-2,500' },
  { id: '2', merchant: '태평소국밥', category: '식대', amount: '-9,000' },
  { id: '3', merchant: '(주) 웰스토리', category: '식대', amount: '-2,500' },
  { id: '4', merchant: '(주) 웰스토리', category: '식대', amount: '-2,500' },
];

const burgerImage = require('./src/assets/icons/burger.png');
const dailyLimitAmount = 15000;
const usedAmount = 9000;
const remainingAmount = Math.max(dailyLimitAmount - usedAmount, 0);

function formatWon(value: number) {
  return value.toLocaleString('ko-KR');
}

function getRingColorByBalance(balanceRatio: number) {
  if (balanceRatio >= 0.6) {
    return THEME.compayBlue;
  }

  if (balanceRatio >= 0.3) {
    return THEME.compayYellow;
  }

  return '#A8C2FF';
}

function BalanceBurgerRing({
  remaining,
  total,
}: {
  remaining: number;
  total: number;
}) {
  const size = 108;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(Math.max(remaining / total, 0), 1) : 0;
  const dashOffset = -circumference * (1 - ratio);
  const ringColor = getRingColorByBalance(ratio);

  return (
    <View style={styles.balanceRingWrap}>
      <Svg height={size} width={size} style={styles.balanceRingSvg}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#C7D3EA"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={ringColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.burgerImageHolder}>
        <Image
          source={burgerImage}
          style={styles.burgerImage}
          resizeMode="cover"
        />
      </View>
    </View>
  );
}

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          backgroundColor={THEME.compayBlue}
        />
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

function TransactionItem({ item }: { item: Transaction }) {
  return (
    <View style={styles.transactionRow}>
      <View style={styles.transactionLeft}>
        <View style={styles.transactionIconBox}>
          <Text style={styles.transactionIcon}>🍽️</Text>
        </View>
        <View>
          <Text style={styles.transactionMerchant}>{item.merchant}</Text>
          <Text style={styles.transactionCategory}>{item.category}</Text>
        </View>
      </View>
      <Text style={styles.transactionAmount}>{item.amount}</Text>
    </View>
  );
}

function getBottomNavPath(width: number, height: number) {
  const corner = 28;
  const notchHalf = 75;
  const notchDepth = 65;
  const notchInset = 40;
  const notchCenterPull = 70;
  const center = width / 2;

  return [
    `M 0 ${corner}`,
    `Q 0 0 ${corner} 0`,
    `L ${center - notchHalf} 0`,
    `C ${center - notchHalf + notchInset} 0 ${
      center - notchCenterPull
    } ${notchDepth} ${center} ${notchDepth}`,
    `C ${center + notchCenterPull} ${notchDepth} ${
      center + notchHalf - notchInset
    } 0 ${center + notchHalf} 0`,
    `L ${width - corner} 0`,
    `Q ${width} 0 ${width} ${corner}`,
    `L ${width} ${height}`,
    `L 0 ${height}`,
    'Z',
  ].join(' ');
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const bottomPadding = Math.max(safeAreaInsets.bottom, 10);
  const navHeight = 76 + bottomPadding;

  return (
    <View style={styles.screen}>
      <View
        style={[
          styles.topSection,
          {
            paddingTop: Math.max(safeAreaInsets.top, 16),
          },
        ]}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>안녕하세요 👋</Text>
            <Text style={styles.userName}>김싸피</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.notificationButton}
          >
            <Text style={styles.notificationIcon}>🔔</Text>
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <View pointerEvents="none" style={styles.heroLinesWrap}>
          {Array.from({ length: 11 }).map((_, index) => (
            <View
              key={`hero-line-${index}`}
              style={[
                styles.heroLine,
                {
                  width: 640 + index * 52,
                  height: 220 + index * 26,
                  bottom: -142 - index * 14,
                  opacity: Math.max(0.08, 0.26 - index * 0.015),
                },
              ]}
            />
          ))}
        </View>
        <View pointerEvents="none" style={styles.heroColorCurve} />
      </View>

      <View style={styles.balanceCardWrap}>
        <View style={styles.balanceCard}>
          <BalanceBurgerRing
            remaining={remainingAmount}
            total={dailyLimitAmount}
          />
          <View style={styles.balanceTextArea}>
            <Text style={styles.balanceLabel}>오늘의 식대 잔액</Text>
            <Text style={styles.balanceValue}>
              {formatWon(remainingAmount)} 원
            </Text>
            <Text style={styles.balanceUsage}>
              사용: {formatWon(usedAmount)}원 / {formatWon(dailyLimitAmount)}원
            </Text>
          </View>
        </View>
        <View style={styles.pageIndicatorRow}>
          <View style={[styles.pageDot, styles.pageDotActive]} />
          <View style={styles.pageDot} />
          <View style={styles.pageDot} />
        </View>
      </View>

      <View style={styles.transactionCard}>
        <View style={styles.transactionHeader}>
          <Text style={styles.transactionHeaderTitle}>결제내역</Text>
          <TouchableOpacity activeOpacity={0.8} style={styles.allViewButton}>
            <Text style={styles.allViewText}>전체보기</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {transactions.map((item, index) => (
          <View key={item.id}>
            {index > 0 ? <View style={styles.divider} /> : null}
            <TransactionItem item={item} />
          </View>
        ))}
      </View>

      <View
        style={[
          styles.bottomNav,
          {
            paddingBottom: bottomPadding,
            height: navHeight,
          },
        ]}
      >
        <Svg
          pointerEvents="none"
          width={screenWidth}
          height={navHeight}
          style={styles.bottomNavShape}
        >
          <Path
            d={getBottomNavPath(screenWidth, navHeight)}
            fill={THEME.compayWhite}
          />
        </Svg>
        <View style={styles.bottomNavContent}>
          <View style={styles.navItemActive}>
            <HomeSelectedIcon width={30} height={30} />
            <View style={styles.navIndicator} />
          </View>

          <View style={styles.qrButtonWrap}>
            <View style={styles.qrShadow} />
            <TouchableOpacity activeOpacity={0.85} style={styles.qrButton}>
              <ScanIcon width={46} height={46} />
            </TouchableOpacity>
          </View>

          <View style={styles.navItem}>
            <MypageIcon width={30} height={30} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEEEEE',
  },
  topSection: {
    height: 320,
    backgroundColor: THEME.compayBlue,
    paddingHorizontal: 24,
    overflow: 'hidden',
  },
  headerRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: {
    color: '#C7D7FE',
    fontSize: 14,
    fontWeight: '500',
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
  notificationButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#6EA0FF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  notificationIcon: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  notificationDot: {
    position: 'absolute',
    right: 12,
    top: 11,
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: '#FF3A2F',
    borderWidth: 1,
    borderColor: THEME.compayBlue,
  },
  heroLinesWrap: {
    position: 'absolute',
    left: -220,
    right: -220,
    bottom: -8,
    height: 260,
  },
  heroLine: {
    position: 'absolute',
    left: '50%',
    transform: [{ translateX: -320 }],
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'transparent',
  },
  heroColorCurve: {
    position: 'absolute',
    left: -100,
    right: -100,
    bottom: -138,
    height: 220,
    backgroundColor: '#EEEEEE',
    borderTopLeftRadius: 220,
    borderTopRightRadius: 220,
  },
  balanceCardWrap: {
    marginTop: -92,
    alignItems: 'center',
  },
  balanceCard: {
    width: '86%',
    backgroundColor: THEME.compayWhite,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.compayYellow,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceRingWrap: {
    width: 108,
    height: 108,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  balanceRingSvg: {
    position: 'absolute',
  },
  burgerImageHolder: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#F8FAFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  burgerImage: {
    width: 78,
    height: 78,
    borderRadius: 39,
  },
  balanceTextArea: {
    flex: 1,
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#344054',
    fontSize: 12,
    fontWeight: '600',
  },
  balanceValue: {
    marginTop: 5,
    color: '#344054',
    fontSize: 30,
    fontWeight: '900',
  },
  balanceUsage: {
    marginTop: 6,
    color: '#8A8A8A',
    fontSize: 10,
    fontWeight: '500',
  },
  pageIndicatorRow: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
  },
  pageDot: {
    width: 7,
    height: 7,
    borderRadius: 7,
    backgroundColor: '#D0D1D5',
  },
  pageDotActive: {
    backgroundColor: THEME.compayYellow,
  },
  transactionCard: {
    marginTop: 14,
    marginHorizontal: 28,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  transactionHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },
  allViewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  allViewText: {
    color: '#101828',
    fontSize: 14,
  },
  chevron: {
    color: THEME.compayBlue,
    fontSize: 20,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#EAECF0',
    marginVertical: 8,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 62,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  transactionIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F2F4F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionIcon: {
    fontSize: 23,
  },
  transactionMerchant: {
    color: '#101828',
    fontSize: 14,
    fontWeight: '600',
  },
  transactionCategory: {
    color: '#667085',
    fontSize: 12,
    marginTop: 2,
  },
  transactionAmount: {
    color: '#344054',
    fontSize: 14,
    fontWeight: '500',
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    overflow: 'visible',
  },
  bottomNavShape: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    zIndex: 1,
  },
  bottomNavContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 46,
    zIndex: 2,
  },
  navItemActive: {
    width: 42,
    alignItems: 'center',
    gap: 8,
  },
  navItem: {
    width: 42,
    alignItems: 'center',
  },
  navIndicator: {
    width: 42,
    height: 4,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    backgroundColor: THEME.compayBlue,
  },
  qrButtonWrap: {
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -48,
    zIndex: 4,
  },
  qrShadow: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(65,130,254,0.2)',
  },
  qrButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: THEME.compayBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
