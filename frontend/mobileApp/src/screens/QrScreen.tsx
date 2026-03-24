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

function QrPaymentCard({ payload, isLoading }: { payload: string | null; isLoading: boolean }) {
  return (
    <View style={styles.qrCard}>
      <View style={styles.qrImageWrap}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#4182FE" />
        ) : payload ? (
          <QRCode
            value={payload}
            size={220}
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
            포인트·머니 <Text style={styles.paymentSubLabel}>| 삼성 4044</Text>
          </Text>
          <Text style={styles.paymentAmount}>48,188원 {'>'}</Text>
        </View>
      </TouchableOpacity>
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
  const [isLoading, setIsLoading] = useState<boolean>(true);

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
      <QrPaymentCard payload={qrPayload} isLoading={isLoading} />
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
});
