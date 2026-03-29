/**
 * 결제 내역 화면 (PaymentHistoryScreen)
 *
 * 디자인: Figma 기반
 * - 상단: TopHeroHeader (bell 아이콘, 인사말, 이름 하드코딩)
 * - 본문: 날짜별 그룹화된 결제 내역 FlatList
 * - 하단: BottomNavigationBar (activeTab='home')
 *
 * [TODO: JWT 구현 후 수정 필요]
 * - employeeId는 현재 props로 전달받거나 없으면 1을 사용합니다.
 * - JWT 구현 후에는 토큰에서 자동으로 추출해야 합니다.
 * - userName("김싸피") 및 hasUnreadNotification도 API/Redux 연동 필요
 */
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BottomNavigationBar from '../components/BottomNavigationBar';
import TopHeroHeader from '../components/TopHeroHeader';
import PaymentDetailModal from '../components/PaymentDetailModal';
import {
  getPaymentHistory,
  TransactionItem,
} from '../services/paymentApi';

// ─────────────────────────────────────────────────
// 타입
// ─────────────────────────────────────────────────

/**
 * 날짜(YYYY-MM-DD) 기준으로 그룹화된 결제 내역 섹션
 */
type DaySection = {
  dateLabel: string; // 표시용 날짜 "MM/DD"
  data: TransactionItem[];
};

type PaymentHistoryScreenProps = {
  /**
   * [TODO: JWT 구현 후 제거]
   * 직원 ID. 전달되지 않으면 기본값 1 사용.
   */
  employeeId?: number;
  /**
   * App.tsx에서 pre-fetch한 데이터 (전체보기 즉시 표시용)
   * 제공되면 최초 로딩 없이 바로 목록이 표시됨
   */
  prefetchedData?: TransactionItem[];
  onPressScan?: () => void;
  onPressHome?: () => void;
  onPressMypage?: () => void;
  onPressNotification?: () => void;
};

// ─────────────────────────────────────────────────
// 유틸: 날짜 파싱 & 그룹화
// ─────────────────────────────────────────────────

function formatDateLabel(isoDate: string): string {
  // "2024-12-31T..." → "12/31"
  const d = new Date(isoDate);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${month}/${day}`;
}

function toDateKey(isoDate: string): string {
  // "2024-12-31T..." → "2024-12-31" (그룹 키)
  return isoDate.slice(0, 10);
}

function groupByDate(items: TransactionItem[]): DaySection[] {
  const map = new Map<string, TransactionItem[]>();
  for (const item of items) {
    const key = toDateKey(item.approved_at);
    const group = map.get(key) ?? [];
    group.push(item);
    map.set(key, group);
  }

  // 날짜 내림차순 정렬
  const sorted = [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));

  return sorted.map(([key, data]) => ({
    dateLabel: formatDateLabel(key + 'T00:00:00'),
    data,
  }));
}

function formatAmount(amount: string | number): string {
  return `-${Number(amount).toLocaleString('ko-KR')}`;
}

// ─────────────────────────────────────────────────
// 서브 컴포넌트: 결제 내역 아이템 1줄
// ─────────────────────────────────────────────────

function TransactionRow({
  item,
  showDate,
  dateLabel,
  onPress,
}: {
  item: TransactionItem;
  showDate: boolean;
  dateLabel: string;
  onPress: (item: TransactionItem) => void;
}) {
  const time = new Date(item.approved_at).toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  // 대소문자 구분 없이 비교하고, FDS(이상거래)가 감지되지 않았을 때만 승인으로 처리
  // 백엔드 반영 전이라 값이 undefined일 수도 있으므로 !== true로 검사
  const isApproved =
    item.status?.toUpperCase() === 'COMPLETED';
  // && item.is_fds_flagged !== true;

  const isFdsFlagged = item.is_fds_flagged;

  const isReceiptRequired = item.is_receipt_required;

  return (
    <TouchableOpacity
      style={styles.row}
      activeOpacity={0.7}
      onPress={() => onPress(item)}
    >
      {/* 날짜: 날짜 그룹에서 첫 번째 아이템만 표시 */}
      <Text style={styles.dateText}>{showDate ? dateLabel : ''}</Text>

      <View style={styles.infoCol}>
        <Text style={styles.merchantText} numberOfLines={1}>
          {item.merchant_name}
        </Text>
        <Text style={styles.descText}>
          {item.category_name} {time}
        </Text>
      </View>

      <Text style={styles.amountText}>{formatAmount(item.amount)}</Text>

      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.statusButton,
          isReceiptRequired
            ? styles.statusButtonReceiptRequired
            : isFdsFlagged
              ? styles.statusButtonReview
              : isApproved
                ? styles.statusButtonApproved
                : styles.statusButtonReview,
        ]}>
        <Text
          style={[
            styles.statusButtonText,
            isReceiptRequired
              ? styles.statusButtonTextReceiptRequired
              : isFdsFlagged
                ? styles.statusButtonTextReview
                : isApproved
                  ? styles.statusButtonTextApproved
                  : styles.statusButtonTextReview,
          ]}>
          {isReceiptRequired ? '영수증' : isFdsFlagged ? '이상거래' : isApproved ? '승인' : '거절'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

// ─────────────────────────────────────────────────
// 메인 화면
// ─────────────────────────────────────────────────

export default function PaymentHistoryScreen({
  employeeId,
  prefetchedData,
  onPressScan,
  onPressHome,
  onPressMypage,
  onPressNotification,
}: PaymentHistoryScreenProps) {
  const name = useSelector((state: RootState) => state.auth.name);
  const { height: screenHeight } = useWindowDimensions();
  const safeAreaInsets = useSafeAreaInsets();
  
  // 가외 높이: 화면 - 헤더(상단 이동 반영 약 140) - 네비바(76 + 하단인셋) - 여유분
  const navBarHeight = 76 + Math.max(safeAreaInsets.bottom, 10);
  const maxCardHeight = screenHeight - 140 - navBarHeight - 70;

  // prefetchedData를 초기값으로 사용하면 진입 시 로딩 없이 즉시 표시됨
  const [sections, setSections] = useState<DaySection[]>(
    prefetchedData && prefetchedData.length > 0
      ? groupByDate(prefetchedData)
      : [],
  );
  // prefetchedData가 있으면 로딩 스피너 숨김 (이미 것이 표시되므로)
  const [loading, setLoading] = useState(!prefetchedData || prefetchedData.length === 0);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 모달 상태
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTransactionIds, setSelectedTransactionIds] = useState<string[] | null>(null);

  const handleRowPress = (item: TransactionItem) => {
    // null이 아닌 트랜잭션 ID 모으기
    const ids: string[] = [];
    if (item.corp_transaction_id) ids.push(item.corp_transaction_id);
    if (item.personal_transaction_id) ids.push(item.personal_transaction_id);

    if (ids.length > 0) {
      setSelectedTransactionIds(ids);
      setModalVisible(true);
    }
  };

  // 결제 내역 불러오기
  const fetchHistory = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else if (sections.length === 0) {
          // prefetchedData가 없으면서 첫 로딩 시에만 스피너 표시
          setLoading(true);
        }
        // 이미 데이터가 있으면 시각적 스피너 없이 백그라운드 갱신
        setError(null);

        // [TODO: JWT 구현 후] employeeId 파라미터 제거
        const res = await getPaymentHistory({
          page: 0,
          size: 50,
        });

        setSections(groupByDate(res.content));
      } catch (e) {
        setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [sections.length],
  );

  useEffect(() => {
    // App에서 넘겨받은 prefetchedData로 화면을 즉시 그린 후,
    // 항상 백그라운드에서 최신 데이터를 한 번 더 불러옵니다.
    // (sections가 이미 있으므로 로딩 스피너는 보이지 않고 조용히 갱신됩니다)
    fetchHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 마운트 1회만 실행

  // FlatList 렌더 아이템: DaySection을 플랫하게 렌더링
  const flatData = sections.flatMap(section =>
    section.data.map((item, idx) => ({
      item,
      showDate: idx === 0,
      dateLabel: section.dateLabel,
      key: `${item.request_id}-${idx}`,
    })),
  );

  // ── 로딩 상태 ──
  if (loading) {
    return (
      <View style={[styles.screen, styles.centerContent]}>
        <ActivityIndicator size="large" color="#4182FE" />
      </View>
    );
  }

  // ── 에러 상태 ──
  if (error) {
    return (
      <View style={[styles.screen, styles.centerContent]}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => fetchHistory()}>
          <Text style={styles.retryText}>다시 시도</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* full-screen 오버레이로서 App.tsx의 헤더를 덮으므로 자체 헤더 포함 */}
      {/* [TODO: hasUnreadNotification을 Redux에서 받아와야 함] */}
      <View style={{ height: 170, overflow: 'visible', zIndex: 0 }}>
        <TopHeroHeader
          safeTopInset={safeAreaInsets.top}
          userName={name}
          hasUnreadNotification={false}
          onPressNotification={onPressNotification ?? (() => { })}
        />
      </View>

      {/* 결제 내역 카드 */}
      {/* App.tsx에서 TopHeroHeader를 이미 렌더링하므로 여기서는 제거 */}
      <View style={[styles.card, { maxHeight: maxCardHeight }]}>
        <Text style={styles.cardTitle}>결제내역</Text>

        {flatData.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>결제 내역이 없습니다.</Text>
          </View>
        ) : (
          <FlatList
            data={flatData}
            keyExtractor={row => row.key}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={styles.divider} />}
            renderItem={({ item: row }) => (
              <TransactionRow
                item={row.item}
                showDate={row.showDate}
                dateLabel={row.dateLabel}
                onPress={handleRowPress}
              />
            )}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => fetchHistory(true)}
                colors={['#4182FE']}
                tintColor="#4182FE"
              />
            }
          />
        )}
      </View>

      {/* 하단 네비게이션 */}
      <BottomNavigationBar
        activeTab="home"
        onPressScan={onPressScan}
        onPressHome={onPressHome}
        onPressMypage={onPressMypage}
      />

      {/* 결제 상세 모달 */}
      <PaymentDetailModal
        visible={modalVisible}
        transactionIds={selectedTransactionIds}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

// ─────────────────────────────────────────────────
// 스타일
// ─────────────────────────────────────────────────

const COLORS = {
  primary: '#4182FE',
  approved: '#4182FE',    // 승인 버튼 배경색
  review: '#FFFFFF',      // 검토 버튼 배경색
  reviewBorder: '#FF6B6B',
  reviewText: '#FF6B6B',
  approvedText: '#FFFFFF',
  receiptRequired: '#FDB022',     // 피그마에서 자주 쓰는 예쁜 노란색
  receiptRequiredText: '#101828',
  text: '#101828',
  subText: '#667085',
  bg: '#EEEEEE',
  cardBg: '#FFFFFF',
  divider: '#EAECF0',
  amountText: '#344054',
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── 결제 내역 카드 ──
  card: {
    flex: 1,
    marginTop: 10,
    marginHorizontal: 16,
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20, // 하단 바 영역 공간 확보는 필요하지만 maxHeight에서 이미 처리됨
    // Figma shadow: 0 -2px 2px rgba(96,96,98,0.50)
    shadowColor: 'rgba(96,96,98,1)',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },

  // ── 결제 아이템 1행 ──
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  dateText: {
    width: 40,
    fontSize: 13,
    color: COLORS.subText,
    flexShrink: 0,
  },
  infoCol: {
    flex: 1,
    paddingHorizontal: 6,
  },
  merchantText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 3,
  },
  descText: {
    fontSize: 12,
    color: COLORS.subText,
  },
  amountText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.amountText,
    marginRight: 10,
    flexShrink: 0,
  },

  // ── 상태 버튼 ──
  statusButton: {
    minWidth: 52,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusButtonApproved: {
    backgroundColor: COLORS.approved,
  },
  statusButtonReview: {
    backgroundColor: COLORS.review,
    borderWidth: 1,
    borderColor: COLORS.reviewBorder,
  },
  statusButtonReceiptRequired: {
    backgroundColor: COLORS.receiptRequired,
  },
  statusButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  statusButtonTextApproved: {
    color: COLORS.approvedText,
  },
  statusButtonTextReview: {
    color: COLORS.reviewText,
  },
  statusButtonTextReceiptRequired: {
    color: COLORS.receiptRequiredText,
  },

  // ── 구분선 ──
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: 2,
  },

  // ── 빈 상태 ──
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    color: COLORS.subText,
    fontSize: 15,
  },

  // ── 에러 상태 ──
  errorText: {
    color: '#FF4D4F',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
});
