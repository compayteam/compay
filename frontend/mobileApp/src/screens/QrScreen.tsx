import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomNavigationBar from '../components/BottomNavigationBar';
import TopHeroHeader from '../components/TopHeroHeader';

type QrScreenProps = {
  hasUnreadNotification: boolean;
  onPressNotification: () => void;
  onPressHome: () => void;
};

const qrImageUri =
  'http://localhost:3845/assets/6d34e798914caa2d4cd6d565079da1dafaf1cb33.png';
const walletImageUri =
  'http://localhost:3845/assets/05fff864165d2e3867520508bf12c177f8e9ad95.png';

function QrPaymentCard() {
  return (
    <View style={styles.qrCard}>
      <View style={styles.qrImageWrap}>
        <Image
          source={{ uri: qrImageUri }}
          style={styles.qrImage}
          resizeMode="contain"
        />
      </View>

      <TouchableOpacity activeOpacity={0.9} style={styles.paymentInfoRow}>
        <Image
          source={{ uri: walletImageUri }}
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

export function QrCardsContent() {
  return (
    <View style={styles.cardContainer}>
      <QrPaymentCard />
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
    backgroundColor: '#EEF4FF',
    borderRadius: 4,
    overflow: 'hidden',
  },
  qrImage: {
    width: '100%',
    aspectRatio: 73 / 71,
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
