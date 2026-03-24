import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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
  categories = []
}: {
  payload: string | null;
  isLoading: boolean;
  balance: number | null;
  categories?: any[];
}) {
  return (
    <View style={styles.qrCard}>
      <View style={styles.qrImageWrap}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#4182FE" />
        ) : payload ? (
          <QRCode
            value={payload}
            size={260}
            backgroundColor="transparent"
          />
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
                {cat.remaining ? cat.remaining.toLocaleString() : '0'}원
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export default function QrScreen({
  hasUnreadNotification,
  onPressNotification,
  onPressHome,
}: QrScreenProps) {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <TopHeroHeader
        safeTopInset={safeAreaInsets.top}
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

export function QrCardsContent({ paymentAuthToken }: { paymentAuthToken?: string }) {
  const employeeId = useSelector((state: RootState) => state.auth.employeeId);
  const [qrPayload, setQrPayload] = useState<string | null>(null);
  const [totalBalance, setTotalBalance] = useState<number | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch balance regardless of QR token
  useEffect(() => {
    if (!employeeId) return;

    axiosInstance.get(`/cards/categories/balance?employeeId=${employeeId}`)
      .then(res => {
        const categories = res.data?.data?.categories || [];
        let sum = 0;
        for (const cat of categories) {
          sum += cat.remaining || 0;
        }
        setCategories(categories);
        setTotalBalance(sum);
      })
      .catch(err => console.error('Failed to fetch balance:', err));
  }, [employeeId]);

  useEffect(() => {
    if (!paymentAuthToken || !employeeId) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    axiosInstance.post(`/payments/qr?employeeId=${employeeId}`, { paymentAuthToken })
      .then(res => {
        if (res.data?.data?.qrPayload) {
          setQrPayload(res.data.data.qrPayload);
        }
      })
      .catch(err => {
        console.error('Failed to fetch QR payload:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [paymentAuthToken]);

  return (
    <View style={styles.cardContainer}>
      <QrPaymentCard payload={qrPayload} isLoading={isLoading} balance={totalBalance} categories={categories} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEEEEE',
  },
  cardContainer: {
    marginTop: -112,
    alignItems: 'center',
  },
  qrCard: {
    width: '84%',
    minHeight: 585,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  qrImageWrap: {
    width: '100%',
    aspectRatio: 73 / 71,
    backgroundColor: '#EEF4FF',
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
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
