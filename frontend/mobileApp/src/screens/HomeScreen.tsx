import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomNavigationBar from '../components/BottomNavigationBar';
import TopHeroHeader from '../components/TopHeroHeader';
import { TransactionItem as ApiTransactionItem } from '../services/paymentApi';

type HomeScreenProps = {
  hasUnreadNotification: boolean;
  onPressNotification: () => void;
  onPressScan: () => void;
};

// 모의 데이터 제거 - 실제 API 데이터를 props로 수신

const burgerImage = require('../assets/icons/burger.png');
const dailyLimitAmount = 15000;
const usedAmount = 9000;
const remainingAmount = Math.max(dailyLimitAmount - usedAmount, 0);

function formatWon(value: number) {
  return value.toLocaleString('ko-KR');
}

function getRingColorByBalance(balanceRatio: number) {
  if (balanceRatio >= 0.6) {
    return '#4182FE';
  }

  if (balanceRatio >= 0.3) {
    return '#FFDC16';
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

// 실제 API TransactionItem을 화면에 표시
function TransactionListItem({ item }: { item: ApiTransactionItem }) {
  const time = new Date(item.approved_at).toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const amountStr = `-${item.amount.toLocaleString('ko-KR')}`;

  return (
    <View style={styles.transactionRow}>
      <View style={styles.transactionLeft}>
        <View style={styles.transactionIconBox}>
          <Text style={styles.transactionIcon}>🍽️</Text>
        </View>
        <View>
          <Text style={styles.transactionMerchant} numberOfLines={1}>{item.merchant_name}</Text>
          <Text style={styles.transactionCategory}>{item.category_name} {time}</Text>
        </View>
      </View>
      <Text style={styles.transactionAmount}>{amountStr}</Text>
    </View>
  );
}

export default function HomeScreen({
  hasUnreadNotification,
  onPressNotification,
  onPressScan,
}: HomeScreenProps) {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <TopHeroHeader
        safeTopInset={safeAreaInsets.top}
        hasUnreadNotification={hasUnreadNotification}
        onPressNotification={onPressNotification}
      />

      <HomeCardsContent />

      <BottomNavigationBar activeTab="home" onPressScan={onPressScan} />
    </View>
  );
}

export function HomeCardsContent({
  onPressAllView,
  recentTransactions = [],  // 실제 API 데이터 (App.tsx에서 pre-fetch하여 전달)
}: {
  onPressAllView?: () => void;
  recentTransactions?: ApiTransactionItem[];
}) {
  // 최대 4개만 표시
  const preview = recentTransactions.slice(0, 4);
  return (
    <>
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
          <TouchableOpacity activeOpacity={0.8} style={styles.allViewButton} onPress={onPressAllView}>
            <Text style={styles.allViewText}>전체보기</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {preview.length === 0 ? (
          <View style={styles.emptyRow}>
            <Text style={styles.emptyText}>최근 결제 내역이 없습니다.</Text>
          </View>
        ) : (
          preview.map((item, index) => (
            <View key={item.request_id}>
              {index > 0 ? <View style={styles.divider} /> : null}
              <TransactionListItem item={item} />
            </View>
          ))
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEEEEE',
  },
  balanceCardWrap: {
    marginTop: -92,
    alignItems: 'center',
  },
  balanceCard: {
    width: '86%',
    backgroundColor: '#FBFBFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFDC16',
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
  },
  pageDot: {
    width: 7,
    height: 7,
    marginHorizontal: 4,
    borderRadius: 7,
    backgroundColor: '#D0D1D5',
  },
  pageDotActive: {
    backgroundColor: '#FFDC16',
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
  },
  allViewText: {
    color: '#101828',
    fontSize: 14,
  },
  chevron: {
    marginLeft: 3,
    color: '#4182FE',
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
  },
  transactionIconBox: {
    width: 48,
    height: 48,
    marginRight: 14,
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
  emptyRow: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: '#667085',
    fontSize: 13,
  },
});
