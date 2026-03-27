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
import Svg, { Path, Circle } from 'react-native-svg';
import SecureKeypad from './SecureKeypad';
import { Alert } from 'react-native';
import biometricService from '../services/biometricService';

type AuthMethod = 'pin' | 'fingerprint';

type QrSecondFactorPanelProps = {
  visible: boolean;
  onClose: () => void;
  onSuccess: (token: string) => void;
  /** FDS 추가 인증 목적 여부 (패널 문구 변경용) */
  isFdsAuth?: boolean;
  /** 인증 시도 횟수 초과 시 콜백 */
  onLimitExceeded?: () => void;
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
  isFdsAuth = false,
  onLimitExceeded,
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
  const [attempts, setAttempts] = React.useState(0);
  const MAX_ATTEMPTS = 3;

  const rippleAnim = React.useRef(new Animated.Value(0)).current;
  const rippleAnim2 = React.useRef(new Animated.Value(0)).current;
  const scanAnim = React.useRef(new Animated.Value(0)).current;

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
      setAttempts(0);
      setKeypadResetTrigger(prev => prev + 1);
    }
  }, [panelAnim, visible, isBiometricEnabled]);

  React.useEffect(() => {
    if (visible && method === 'fingerprint') {
      // 리플 애니메이션 루프
      const createRipple = (anim: Animated.Value, delay: number) => {
        return Animated.loop(
          Animated.sequence([
            Animated.delay(delay),
            Animated.timing(anim, {
              toValue: 1,
              duration: 2000,
              easing: Easing.out(Easing.quad),
              useNativeDriver: true,
            }),
          ])
        );
      };

      const ripple1 = createRipple(rippleAnim, 0);
      const ripple2 = createRipple(rippleAnim2, 1000);

      const scanner = Animated.loop(
        Animated.sequence([
          Animated.timing(scanAnim, {
            toValue: 1,
            duration: 1500,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(scanAnim, {
            toValue: 0,
            duration: 1500,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ])
      );

      ripple1.start();
      ripple2.start();
      scanner.start();

      return () => {
        ripple1.stop();
        ripple2.stop();
        scanner.stop();
        rippleAnim.setValue(0);
        rippleAnim2.setValue(0);
        scanAnim.setValue(0);
      };
    }
  }, [visible, method, rippleAnim, rippleAnim2, scanAnim]);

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

        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);

        if (nextAttempts >= MAX_ATTEMPTS) {
          Alert.alert('인증 실패', '인증 시도 횟수(3회)를 초과하여 결제가 자동 취소되었습니다.', [
            { text: '확인', onPress: () => onLimitExceeded?.() }
          ]);
          return;
        }

        const errorMsg = error.response?.data?.message || `인증 정보가 올바르지 않습니다. (${nextAttempts}/${MAX_ATTEMPTS})`;
        setError(errorMsg);
        setPin('');
        setKeypadResetTrigger(prev => prev + 1);
      }
    },
    [onSuccess, pinShakeAnim, employeeId, attempts, onLimitExceeded],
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

      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);

      if (nextAttempts >= MAX_ATTEMPTS) {
        Alert.alert('인증 실패', '인증 시도 횟수(3회)를 초과하여 결제가 자동 취소되었습니다.', [
          { text: '확인', onPress: () => onLimitExceeded?.() }
        ]);
        return;
      }

    }
  }, [onSuccess, employeeId, isBioAvailable, keysExist, handleBioRegister, attempts, onLimitExceeded]);

  // 탭 클릭 시 자동 실행 제거 (사용자가 직접 아이콘을 누를 때만 실행되도록 변경)
  /*
  React.useEffect(() => {
    if (visible && isBiometricEnabled && method === 'fingerprint' && keysExist) {
      // 약간의 딜레이를 주어 패널 애니메이션과 겹치지 않게 함
      const timer = setTimeout(() => {
        handleBioAuth();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [visible, isBiometricEnabled, keysExist, handleBioAuth]);
  */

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

        {method === 'pin' ? (
          <View style={styles.pinSection}>
            <Text style={styles.pinHint}>
              {isFdsAuth
                ? '이상 거래가 감지되었습니다.\n결제를 승인하려면 비밀번호를 입력해 주세요.'
                : '결제 비밀번호를 입력해 주세요.'}
            </Text>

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
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleBioAuth}
              style={styles.bioVisualContainer}
            >
              {/* Background Glow */}
              <View style={styles.bioBackgroundGlow} />

              {/* Ripples */}
              {[rippleAnim, rippleAnim2].map((anim, i) => (
                <Animated.View
                  key={`ripple-${i}`}
                  style={[
                    styles.ripple,
                    {
                      opacity: anim.interpolate({
                        inputRange: [0, 0.4, 1],
                        outputRange: [0, 0.3, 0],
                      }),
                      transform: [
                        {
                          scale: anim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.8, 2.4],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              ))}

              <View style={styles.fingerprintCircle}>
                <Svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M12 11C12 11.5523 11.5523 12 11 12C10.4477 12 10 11.5523 10 11C10 10.4477 10.4477 10 11 10C11.5523 10 12 10.4477 12 11Z"
                    fill="#3182F6"
                  />
                  <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M11 2C6.02944 2 2 6.02944 2 11V12C2 12.5523 2.44772 13 3 13C3.55228 13 4 12.5523 4 12V11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11V15C18 15.5523 18.4477 16 19 16C19.5523 16 20 15.5523 20 15V11C20 6.02944 15.9706 2 11 2Z"
                    fill="#3182F6"
                  />
                  <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M1 18C1 17.4477 1.44772 17 2 17H3C3.55228 17 4 17.4477 4 18V21C4 21.5523 3.55228 22 3 22H2C1.44772 22 1 21.5523 1 21V18ZM20 21C20 21.5523 20.4477 22 21 22H22C22.5523 22 23 21.5523 23 21V18C23 17.4477 22.5523 17 22 17H21C20.4477 17 20 17.4477 20 18V21Z"
                    fill="#3182F6"
                  />
                  <Path
                    d="M7 11V16C7 16.5523 7.44772 17 8 17C8.55228 17 9 16.5523 9 16V11C9 9.89543 9.89543 9 11 9C12.1046 9 13 9.89543 13 11V18C13 18.5523 13.4477 19 14 19C14.5523 19 15 18.5523 15 18V11C15 8.79086 13.2091 7 11 7C8.79086 7 7 8.79086 7 11Z"
                    fill="#3182F6"
                  />
                </Svg>

                {/* Scanning Line */}
                <Animated.View
                  style={[
                    styles.scanLine,
                    {
                      transform: [{
                        translateY: scanAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-35, 35],
                        })
                      }]
                    }
                  ]}
                />
              </View>
            </TouchableOpacity>

            {/* Tooltip/Guide - Repositioned below icon */}
            <View style={styles.bioTooltip}>
              <Text style={styles.bioTooltipText}>아이콘을 눌러 지문 인증</Text>
            </View>

            <Text style={styles.bioHint}>
              {!keysExist && '삼성 패스 등 기기에 등록된 지문을 사용하여 안전하게 결제할 수 있습니다.'}
            </Text>

            {isBioLoading && (
              <View style={styles.bioLoadingOverlay}>
                <ActivityIndicator size="small" color="#3182F6" />
              </View>
            )}

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setMethod('pin')}
              style={styles.fallbackButton}
            >
              <Text style={styles.fallbackButtonText}>
                {isFdsAuth ? 'PIN 번호로 승인' : 'PIN 번호로 발급'}
              </Text>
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
    marginTop: 40,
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
    marginTop: 50,
    alignItems: 'center',
  },
  bioHeader: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
    letterSpacing: 2,
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  bioVisualContainer: {
    width: 170,
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 8,
  },
  bioBackgroundGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F8FAFC',
    zIndex: 0,
  },
  fingerprintCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#EEF4FF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#3182F6',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: 'rgba(49, 130, 246, 0.6)',
    zIndex: 3,
    shadowColor: '#3182F6',
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  ripple: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#3182F6',
    zIndex: 1,
  },
  bioTitle: {
    color: '#101828',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
  },
  bioTooltip: {
    marginTop: 20,
    backgroundColor: 'rgba(49, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderColor: 'rgba(49, 130, 246, 0.2)',
  },
  bioTooltipText: {
    color: '#3182F6',
    fontSize: 12,
    fontWeight: '700',
  },
  bioHint: {
    marginTop: 8,
    color: '#667085',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 20,
    maxWidth: 240,
  },
  bioLoadingOverlay: {
    marginTop: 16,
    height: 24,
    justifyContent: 'center',
  },
  bioButton: {
    marginTop: 20,
    width: '100%',
    height: 54,
    borderRadius: 14,
    backgroundColor: '#3182F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bioButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  fallbackButton: {
    marginTop: 24,
    paddingVertical: 10,
  },
  fallbackButtonText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
});