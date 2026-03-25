import React from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import axiosInstance from '../api/axiosInstance';
import SecureKeypad from './SecureKeypad';
import { Alert } from 'react-native';
import biometricService from '../services/biometricService';

type AuthMethod = 'pin' | 'fingerprint';

type QrSecondFactorPanelProps = {
  visible: boolean;
  onClose: () => void;
  onSuccess: (token: string) => void;
};

const PIN_LENGTH = 6;

function PinDot({ filled, shakeAnim }: { filled: boolean; shakeAnim?: Animated.Value }) {
  const shakeStyle = shakeAnim
    ? {
        transform: [
          {
            translateX: shakeAnim.interpolate({
              inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1],
              outputRange: [0, -24, 24, -24, 24, 0],
            }),
          },
        ],
      }
    : {};

  return (
    <Animated.View style={[styles.pinDot, filled && styles.pinDotFilled, shakeStyle]} />
  );
}

export default function QrSecondFactorPanel({
  visible,
  onClose,
  onSuccess,
}: QrSecondFactorPanelProps) {
  const panelAnim = React.useRef(new Animated.Value(0)).current;
  const pinShakeAnim = React.useRef(new Animated.Value(0)).current;
  const [method, setMethod] = React.useState<AuthMethod>('pin');
  const [pin, setPin] = React.useState('');
  const [error, setError] = React.useState('');
  const [isBioLoading, setIsBioLoading] = React.useState(false);
  const [keypadResetTrigger, setKeypadResetTrigger] = React.useState(0);
  const [keysExist, setKeysExist] = React.useState(false);
  const [isBioAvailable, setIsBioAvailable] = React.useState(false);

  const { employeeId, isBiometricEnabled } = useSelector((state: RootState) => state.auth);

  const checkBiometricStatus = React.useCallback(async () => {
    try {
      const { available, keysExist: exists } = await biometricService.getBiometricStatus();
      setIsBioAvailable(available);
      setKeysExist(exists);
    } catch (err) {
      console.error('Biometric status check failed:', err);
    }
  }, []);

  React.useEffect(() => {
    Animated.timing(panelAnim, {
      toValue: visible ? 1 : 0,
      duration: visible ? 220 : 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    if (visible) {
      setMethod(isBiometricEnabled ? 'fingerprint' : 'pin');
      setPin('');
      setError('');
      setIsBioLoading(false);
      setKeypadResetTrigger(prev => prev + 1);
    }
  }, [panelAnim, visible, isBiometricEnabled]);

  React.useEffect(() => {
    if (visible && method === 'fingerprint') {
      checkBiometricStatus();
    }
  }, [visible, method, checkBiometricStatus]);

  const verifyPin = React.useCallback(
    async (nextPin: string) => {
      try {
        const response = await axiosInstance.post(
          `/payments/auth/verify?employeeId=${employeeId}`,
          {
            type: 'PIN',
            purpose: 'QR',
            value: nextPin,
          }
        );

        if (response.data?.data?.paymentAuthToken) {
          onSuccess(response.data.data.paymentAuthToken);
          return;
        } else {
          throw new Error('Verification failed');
        }
      } catch (error: any) {
        Animated.sequence([
          Animated.timing(pinShakeAnim, {
            toValue: 1,
            duration: 600,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(pinShakeAnim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]).start();

        const errorMsg = error.response?.data?.message || 'PIN 번호가 올바르지 않습니다. 다시 입력해 주세요.';
        setError(errorMsg);
        setPin('');
        setKeypadResetTrigger(prev => prev + 1);
      }
    },
    [onSuccess, pinShakeAnim, employeeId],
  );

  const handlePinPress = React.useCallback(
    (digit: string) => {
      if (pin.length >= PIN_LENGTH) {
        return;
      }

      setError('');
      const nextPin = `${pin}${digit}`;
      setPin(nextPin);

      if (nextPin.length === PIN_LENGTH) {
        setTimeout(() => verifyPin(nextPin), 80);
      }
    },
    [pin, verifyPin],
  );

  const handlePinDelete = React.useCallback(() => {
    if (!pin.length) {
      return;
    }

    setError('');
    setPin(prev => prev.slice(0, -1));
  }, [pin.length]);

  const handleBioRegister = React.useCallback(async () => {
    setError('');
    setIsBioLoading(true);
    try {
      if (!isBioAvailable) {
        Alert.alert('오류', '이 기기에서 사용할 수 있는 지문 인식 센서가 없습니다.');
        return;
      }
      if (employeeId) {
        await biometricService.registerBiometrics(employeeId);
        setKeysExist(true);
        Alert.alert('활성화 완료', '지문 인증이 성공적으로 활성화되었습니다.');
      }
    } catch (error: any) {
      console.error('Biometric Register Error:', error);
      setError('지문 활성화에 실패했습니다. 다시 시도해 주세요.');
    } finally {
      setIsBioLoading(false);
    }
  }, [employeeId, isBioAvailable]);

  const handleBioAuth = React.useCallback(async () => {
    setError('');

    try {
      if (!isBioAvailable) {
        Alert.alert('오류', '이 기기에서 사용할 수 있는 지문 인식 센서가 없습니다.');
        return;
      }

      if (!keysExist) {
        handleBioRegister();
        return;
      }

      setIsBioLoading(true);

      const challengeRes = await axiosInstance.get('/payments/auth/challenge');
      const challenge = challengeRes.data.data.challenge;

      const signature = await biometricService.createSignature(challenge);

      if (signature) {
        const response = await axiosInstance.post(
          `/payments/auth/verify?employeeId=${employeeId}`,
          {
            type: 'BIOMETRIC',
            purpose: 'QR',
            value: signature,
            challenge: challenge
          }
        );

        if (response.data?.data?.paymentAuthToken) {
          setIsBioLoading(false);
          onSuccess(response.data.data.paymentAuthToken);
        } else {
          throw new Error('Verification failed');
        }
      } else {
        setIsBioLoading(false);
      }
    } catch (error: any) {
      console.error('Payment Biometric Auth Error:', error);
      setIsBioLoading(false);
      
      let errorMsg = '지문 인증에 실패했습니다. 다시 시도해 주세요.';
      
      if (error.message?.includes('No installed provider supports this key')) {
        errorMsg = '지문 보안 키가 올바르지 않습니다. 다시 설정해 주세요.';
        setKeysExist(false);
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      }
      
      setError(errorMsg);
    }
  }, [onSuccess, employeeId, isBioAvailable, keysExist, handleBioRegister]);

  React.useEffect(() => {
    if (visible && isBiometricEnabled && method === 'fingerprint' && keysExist) {
      // 약간의 딜레이를 주어 패널 애니메이션과 겹치지 않게 함
      const timer = setTimeout(() => {
        handleBioAuth();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [visible, isBiometricEnabled, keysExist, handleBioAuth]);

  const overlayStyle = {
    opacity: panelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    }),
  };

  const panelStyle = {
    opacity: panelAnim,
    transform: [
      {
        translateY: panelAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [42, 0],
        }),
      },
      {
        scale: panelAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.96, 1],
        }),
      },
    ],
  };

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[styles.overlay, overlayStyle]}
    >
      <Pressable style={styles.scrim} onPress={onClose} />

      <Animated.View style={[styles.panel, panelStyle]}>
        <View style={styles.grabber} />
        <Text style={styles.title}>2차 인증</Text>
        <Text style={styles.subtitle}>QR 코드를 생성하려면 인증이 필요합니다.</Text>

        <Text style={styles.sectionLabel}>인증 수단</Text>
        <View style={styles.methodTabs}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setMethod('pin')}
            style={[styles.methodTab, method === 'pin' && styles.methodTabActive]}
          >
            <Text
              style={[styles.methodTabText, method === 'pin' && styles.methodTabTextActive]}
            >
              PIN
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setMethod('fingerprint')}
            style={[
              styles.methodTab,
              method === 'fingerprint' && styles.methodTabActive,
            ]}
          >
            <Text
              style={[
                styles.methodTabText,
                method === 'fingerprint' && styles.methodTabTextActive,
              ]}
            >
              지문 인식
            </Text>
          </TouchableOpacity>
        </View>

        {method === 'pin' ? (
          <View style={styles.pinSection}>
            <Text style={styles.pinHint}>6자리 PIN 번호를 입력해 주세요.</Text>

            <View style={styles.pinDotsRow}>
              {Array.from({ length: PIN_LENGTH }).map((_, idx) => (
                <PinDot key={`pin-dot-${idx}`} filled={idx < pin.length} shakeAnim={pinShakeAnim} />
              ))}
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.keypadWrapper}>
              <SecureKeypad
                onKeyPress={handlePinPress}
                onBackspace={handlePinDelete}
                shuffle={true}
                resetTrigger={keypadResetTrigger}
                theme="light"
              />
            </View>

          </View>
        ) : (
          <View style={styles.bioSection}>
            <Text style={styles.bioTitle}>
              {keysExist ? '지문 인식으로 인증' : '지문 인증 활성화'}
            </Text>
            <Text style={styles.bioHint}>
              {keysExist 
                ? '디바이스 생체 인증을 진행하면 QR 코드가 생성됩니다.'
                : '삼성 패스 등 기기에 등록된 지문을 사용하여 안전하게 결제할 수 있습니다.'}
            </Text>

            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleBioAuth}
              style={styles.bioButton}
            >
              {isBioLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.bioButtonText}>
                  {keysExist ? '인증하기' : '지금 활성화하기'}
                </Text>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setMethod('pin')}
              style={styles.fallbackButton}
            >
              <Text style={styles.fallbackButtonText}>PIN 번호로 발급받기</Text>
            </TouchableOpacity>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>
        )}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 50,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.44)',
  },
  panel: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 34,
  },
  grabber: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#E6EAF0',
  },
  title: {
    marginTop: 14,
    color: '#101828',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  subtitle: {
    marginTop: 8,
    color: '#7B8794',
    fontSize: 14,
    fontWeight: '600',
  },
  sectionLabel: {
    marginTop: 18,
    marginBottom: 10,
    color: '#5B6674',
    fontSize: 12,
    fontWeight: '700',
  },
  methodTabs: {
    flexDirection: 'row',
    backgroundColor: '#F2F4F8',
    borderRadius: 16,
    padding: 4,
  },
  methodTab: {
    flex: 1,
    minHeight: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodTabActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#111827',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 2,
  },
  methodTabText: {
    color: '#7B8794',
    fontSize: 13,
    fontWeight: '700',
  },
  methodTabTextActive: {
    color: '#1D4ED8',
  },
  pinSection: {
    marginTop: 20,
  },
  pinHint: {
    color: '#596273',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  pinDotsRow: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  pinDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#DDE2EB',
    marginHorizontal: 7,
  },
  pinDotFilled: {
    backgroundColor: '#2F6BFF',
  },
  errorText: {
    marginTop: 12,
    color: '#E5484D',
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '600',
  },
  keypadWrapper: {
    marginTop: 40,
    marginHorizontal: -10,
  },
  bioSection: {
    marginTop: 20,
    alignItems: 'center',
  },
  bioTitle: {
    color: '#101828',
    fontSize: 18,
    fontWeight: '800',
  },
  bioHint: {
    marginTop: 8,
    color: '#667085',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 20,
  },
  bioButton: {
    marginTop: 20,
    width: '100%',
    height: 54,
    borderRadius: 14,
    backgroundColor: '#3182F6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3182F6',
    shadowOpacity: 0.28,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 4,
  },
  bioButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  fallbackButton: {
    marginTop: 20,
    paddingVertical: 10,
  },
  fallbackButtonText: {
    color: '#667085',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});