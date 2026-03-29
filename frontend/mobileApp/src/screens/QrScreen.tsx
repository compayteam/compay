import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BottomNavigationBar from '../components/BottomNavigationBar';
import TopHeroHeader from '../components/TopHeroHeader';
import axiosInstance from '../api/axiosInstance';
import QRCode from 'react-native-qrcode-svg';

type QrScreenProps = {
  hasUnreadNotification: boolean;
  onPressNotification: () => void;
  onPressHome: () => void;
};

const walletImage = require('../assets/icons/wallet.png');

function QrPaymentCard({
  payload,
  isLoading,
  balance,
  categories = [],
  timeLeft,
  onRefresh
}: {
  payload: string | null;
  isLoading: boolean;
  balance: number | null;
  categories?: any[];
  timeLeft: number;
  onRefresh?: () => void;
}) {
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <ScrollView 
      style={styles.qrCard}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      <View style={styles.timerHeader}>
        <Text style={styles.timerLabel}>남은 시간 </Text>
        <Text style={[styles.timerValue, timeLeft <= 10 && { color: '#FF4D4D' }]}>
          {formatTime(timeLeft)}
        </Text>
      </View>

      <View style={styles.qrImageWrap}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#4182FE" />
        ) : payload ? (
          <>
            <QRCode
              value={payload}
              size={260}
              backgroundColor="transparent"
            />
            {timeLeft <= 0 && (
              <View style={styles.expiredOverlay}>
                <Text style={styles.expiredText}>시간이 만료되었습니다.</Text>
                <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
                  <Text style={styles.refreshButtonText}>재발급</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        ) : (
          <Text style={styles.errorText}>QR 코드를 불러올 수 없습니다.</Text>
        )}
      </View>

      <TouchableOpacity activeOpacity={0.9} style={styles.paymentInfoRow}>
        <Image
          source={walletImage}
          style={styles.walletImage}
          resizeMode="contain"
        />
        <View>
          <Text style={styles.paymentLabel}>
            총 보유 잔액 <Text style={styles.paymentSubLabel}>| 사내 복지포인트</Text>
          </Text>
          <Text style={styles.paymentAmount}>
            {balance !== null ? `${balance.toLocaleString()}원` : '...'}
          </Text>
        </View>
      </TouchableOpacity>

      {categories.length > 0 && (
        <View style={styles.categoryList}>
          {categories.map((cat, index) => (
            <View key={index} style={styles.categoryItem}>
              <Text style={styles.categoryName}>{cat.category}</Text>
              <Text style={styles.categoryBalance}>
                {cat.dailyRemaining ? cat.dailyRemaining.toLocaleString() : '0'}원
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

export default function QrScreen({
  hasUnreadNotification,
  onPressNotification,
  onPressHome,
}: QrScreenProps) {
  const name = useSelector((state: RootState) => state.auth.name);
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <TopHeroHeader
        safeTopInset={safeAreaInsets.top}
        userName={name}
        hasUnreadNotification={hasUnreadNotification}
        onPressNotification={onPressNotification}
      />

      <QrCardsContent />

      <BottomNavigationBar
        activeTab="none"
        qrActive
        onPressHome={onPressHome}
      />
    </View>
  );
}

export function QrCardsContent({ 
  paymentAuthToken,
  onRefresh,
  isActive
}: { 
  paymentAuthToken?: string;
  onRefresh?: () => void;
  isActive?: boolean;
}) {
  const { height: screenHeight } = useWindowDimensions();
  const safeAreaInsets = useSafeAreaInsets();
  
  // 가용 높이: 화면 - 헤더(상단 이동 반영 약 160) - 네비바(76 + 하단인셋) - 여유분
  const navBarHeight = 76 + Math.max(safeAreaInsets.bottom, 10);
  const maxContentHeight = screenHeight - 160 - navBarHeight - 10;

  const employeeId = useSelector((state: RootState) => state.auth.employeeId);
  const [qrPayload, setQrPayload] = useState<string | null>(null);
  const [totalBalance, setTotalBalance] = useState<number | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch balance regardless of QR token
  useEffect(() => {
    if (!employeeId || (isActive === false)) return;

    axiosInstance.get(`/cards/categories/balance`)
      .then(res => {
        const categories = res.data?.data?.categories || [];
        let sum = 0;
        for (const cat of categories) {
          sum += cat.dailyRemaining || 0;
        }
        setCategories(categories);
        setTotalBalance(sum);
      })
      .catch(err => console.error('Failed to fetch balance:', err));
  }, [isActive]);

  useEffect(() => {
    if (!paymentAuthToken) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    axiosInstance.post('/payments/qr', { paymentAuthToken })
      .then(res => {
        if (res.data?.data?.qrPayload) {
          setQrPayload(res.data.data.qrPayload);
          setTimeLeft(60); // Reset timer on new payload
        }
      })
      .catch(err => {
        console.error('Failed to fetch QR payload:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [paymentAuthToken]);

  // Expiry Timer Logic
  useEffect(() => {
    if (!qrPayload || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [qrPayload, timeLeft]);

  return (
    <View style={[styles.cardContainer, { maxHeight: maxContentHeight }]}>
      <QrPaymentCard
        payload={qrPayload}
        isLoading={isLoading}
        balance={totalBalance}
        categories={categories}
        timeLeft={timeLeft}
        onRefresh={onRefresh}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEEEEE',
  },
  cardContainer: {
    marginTop: -10,
    alignItems: 'center',
    flex: 1, // 가용 공간 채우기
  },
  qrCard: {
    width: '88%', // 약간 좌우로 넓힘
    flexShrink: 1, // 높이 제한 시 줄어듦 허용
    borderRadius: 24, // 더 둥글게
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  qrImageWrap: {
    width: '100%',
    aspectRatio: 73 / 71,
    backgroundColor: '#EEF4FF',
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  expiredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  expiredText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  expiredSubText: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  refreshButton: {
    marginTop: 16,
    backgroundColor: '#4182FE',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
  },
  refreshButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  timerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    paddingVertical: 4,
  },
  timerLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  timerValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4182FE',
  },
  errorText: {
    color: '#888',
    fontSize: 14,
  },
  paymentInfoRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 100,
  },
  walletImage: {
    width: 100,
    height: 100,
    marginRight: 2,
  },
  paymentLabel: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 16,
  },
  paymentSubLabel: {
    color: '#9A9A9A',
  },
  paymentAmount: {
    marginTop: 8,
    color: '#000000',
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 32,
  },
  categoryList: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#ECF0F6',
    paddingTop: 16,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  categoryName: {
    fontSize: 15,
    color: '#5B6674',
    fontWeight: '600',
  },
  categoryBalance: {
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '700',
  },
});
