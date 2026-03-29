import React from 'react';
import { Dimensions, FlatList, Image, ListRenderItem, ScrollView, StyleSheet, Text, TouchableOpacity, View, NativeScrollEvent, NativeSyntheticEvent, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BottomNavigationBar from '../components/BottomNavigationBar';
import TopHeroHeader from '../components/TopHeroHeader';
import axiosInstance from '../api/axiosInstance';
import { TransactionItem as ApiTransactionItem } from '../services/paymentApi';
import PaymentDetailModal from '../components/PaymentDetailModal';

type HomeScreenProps = {
  hasUnreadNotification: boolean;
  onPressNotification: () => void;
  onPressScan: () => void;
};

const burgerImage = require('../assets/icons/burger.png');

function formatWon(value: number | string) {
  return Number(value).toLocaleString('ko-KR');
}

function getRingColorByBalance(balanceRatio: number) {
  // if (balanceRatio >= 0.6) {
  //   return '#FFDC16';
  // }

  // if (balanceRatio >= 0.3) {
  //   return '#FFDC16';
  // }

  return '#FFDC16';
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
function TransactionListItem({ item, onPress }: { item: ApiTransactionItem; onPress: (item: ApiTransactionItem) => void }) {
  const time = new Date(item.approved_at).toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const amountStr = `-${Number(item.amount).toLocaleString('ko-KR')}`;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.transactionRow}
      onPress={() => onPress(item)}
    >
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
    </TouchableOpacity>
  );
}

export default function HomeScreen({ hasUnreadNotification, onPressNotification, onPressScan }: HomeScreenProps) {
  const name = useSelector((state: RootState) => state.auth.name);
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <View style={{ height: 170, overflow: 'visible', zIndex: 0 }}>
        <TopHeroHeader
          safeTopInset={safeAreaInsets.top}
          userName={name}
          hasUnreadNotification={hasUnreadNotification}
          onPressNotification={onPressNotification}
        />
      </View>

      <HomeCardsContent isActive={true} />

      <BottomNavigationBar activeTab="home" onPressScan={onPressScan} />
    </View>
  );
}

export function HomeCardsContent({
  onPressAllView,
  recentTransactions = [],
  isActive,
}: {
  onPressAllView?: () => void;
  recentTransactions?: ApiTransactionItem[];
  isActive?: boolean;
}) {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;
  const safeAreaInsets = useSafeAreaInsets();
  
  // 가용 높이 계산: 화면 전체 - 헤더(사용자 설정 -150 반영) - 네비바(76 + 하단인셋) - 상단카드영역(약 160 + @)
  const navBarHeight = 76 + Math.max(safeAreaInsets.bottom, 10);
  const maxTransactionCardHeight = windowHeight - 150 - navBarHeight - 160 - 20;

  const employeeId = useSelector((state: RootState) => state.auth.employeeId);
  const [mealBalance, setMealBalance] = React.useState<{
    remaining: number;
    total: number;
    used: number;
  } | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  // 모달 상태
  const [modalVisible, setModalVisible] = React.useState(false);
  const [selectedTransactionIds, setSelectedTransactionIds] = React.useState<string[] | null>(null);

  const handleTransactionPress = (item: ApiTransactionItem) => {
    const ids: string[] = [];
    if (item.corp_transaction_id) ids.push(item.corp_transaction_id);
    if (item.personal_transaction_id) ids.push(item.personal_transaction_id);

    if (ids.length > 0) {
      setSelectedTransactionIds(ids);
      setModalVisible(true);
    }
  };

  React.useEffect(() => {
    if (!employeeId || (isActive === false)) return;

    axiosInstance.get(`/cards/categories/balance`)
      .then(res => {
        const categories = res.data?.data?.categories || [];
        // '식대' 또는 '식비'가 포함된 카테고리 찾기
        const mealCat = categories.find((c: any) => c.category.includes('식대') || c.category.includes('식비'));
        if (mealCat) {
          setMealBalance({
            remaining: mealCat.dailyRemaining || 0,
            total: mealCat.dailyLimit || 0,
            used: mealCat.dailyUsed || 0,
          });
        }
      })
      .catch(err => console.error('Failed to fetch meal balance:', err));
  }, [isActive]);

  // 최대 4개만 표시
  const preview = recentTransactions.slice(0, 4);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / slideSize);
    setActiveIndex(index);
  };

  const balanceCards = [
    { id: 'meal', type: 'meal' },
    { id: 'coming-soon', type: 'coming-soon' },
  ];

  const renderBalanceItem: ListRenderItem<any> = ({ item }) => {
    if (item.type === 'meal') {
      return (
        <View style={[styles.balanceCardContainer, { width: windowWidth }]}>
          <View style={styles.balanceCard}>
            <BalanceBurgerRing
              remaining={mealBalance?.remaining || 0}
              total={mealBalance?.total || 0}
            />
            <View style={styles.balanceTextArea}>
              <Text style={styles.balanceLabel}>오늘의 식대 잔액</Text>
              <Text style={styles.balanceValue}>
                {mealBalance ? formatWon(mealBalance.remaining) : '...'} 원
              </Text>
              <Text style={styles.balanceUsage}>
                사용: {mealBalance ? formatWon(mealBalance.used) : '0'}원 / {mealBalance ? formatWon(mealBalance.total) : '0'}원
              </Text>
            </View>
          </View>
        </View>
      );
    }
    return (
      <View style={[styles.balanceCardContainer, { width: windowWidth }]}>
        <View style={[styles.balanceCard, styles.comingSoonCard]}>
          <View style={styles.comingSoonIconWrap}>
            <Text style={styles.comingSoonEmoji}>⏳</Text>
          </View>
          <View style={styles.balanceTextArea}>
            <Text style={styles.comingSoonTitle}>서비스 준비 중</Text>
            <Text style={styles.comingSoonDesc}>
              통신비, 접대비 등{'\n'}다양한 혜택이 곧 추가됩니다!
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.homeContentContainer}>
      <View style={styles.balanceCardWrap}>
        <FlatList
          data={balanceCards}
          keyExtractor={item => item.id}
          renderItem={renderBalanceItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          snapToInterval={windowWidth}
          decelerationRate="fast"
          style={[styles.cardScrollView, { width: windowWidth }]}
          contentContainerStyle={{ paddingHorizontal: 0 }}
        />

        <View style={styles.pageIndicatorRow}>
          <View style={[styles.pageDot, activeIndex === 0 && styles.pageDotActive]} />
          <View style={[styles.pageDot, activeIndex === 1 && styles.pageDotActive]} />
        </View>
      </View>

      <View style={[styles.transactionCard, { maxHeight: maxTransactionCardHeight }]}>
        <View style={styles.transactionHeader}>
          <Text style={styles.transactionHeaderTitle}>결제내역</Text>
          <TouchableOpacity activeOpacity={0.8} style={styles.allViewButton} onPress={onPressAllView}>
            <Text style={styles.allViewText}>전체보기</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 10 }}
        >
          {preview.length === 0 ? (
            <View style={styles.emptyRow}>
              <Text style={styles.emptyText}>최근 결제 내역이 없습니다.</Text>
            </View>
          ) : (
            preview.map((item, index) => (
              <View key={item.request_id}>
                {index > 0 ? <View style={styles.divider} /> : null}
                <TransactionListItem item={item} onPress={handleTransactionPress} />
              </View>
            ))
          )}
        </ScrollView>
      </View>

      <PaymentDetailModal
        visible={modalVisible}
        transactionIds={selectedTransactionIds}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEEEEE',
  },
  homeContentContainer: {
    flex: 1,
    width: '100%',
  },
  balanceCardWrap: {
    width: '100%',
    height: 160, // 카드(140) + 상단 여유분을 포함한 스크롤 인식 구역
  },
  cardScrollView: {
    width: '100%',
  },
  cardScrollContent: {
    paddingHorizontal: 0,
  },
  balanceCardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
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
    minHeight: 140,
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
  comingSoonCard: {
    backgroundColor: '#F9FAFB',
  },
  comingSoonIconWrap: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#F2F4F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  comingSoonEmoji: {
    fontSize: 48,
  },
  comingSoonTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#475467',
  },
  comingSoonDesc: {
    marginTop: 6,
    fontSize: 12,
    color: '#667085',
    textAlign: 'center',
    lineHeight: 18,
  },
  pageIndicatorRow: {
    marginTop: 8, // 카드와 겹치지 않게 적절한 상단 여백 (바닥에서 떼어냄)
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 4,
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
