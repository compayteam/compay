import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated, ActivityIndicator, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import SecureKeypad from '../components/SecureKeypad';
import axiosInstance from '../api/axiosInstance';
import ReactNativeBiometrics from 'react-native-biometrics';
import DeviceInfo from 'react-native-device-info';
import { Alert } from 'react-native';

interface PinRegistrationScreenProps {
  onSuccess: () => void;
}

export default function PinRegistrationScreen({ onSuccess }: PinRegistrationScreenProps) {
  const insets = useSafeAreaInsets();
  const employeeId = useSelector((state: RootState) => state.auth.employeeId);

  const [phase, setPhase] = useState<'create' | 'confirm'>('create');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [resetTrigger, setResetTrigger] = useState(0);

  const shakeAnim = useRef(new Animated.Value(0)).current;

  const triggerShake = () => {
    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true })
    ]).start();
  };

  const handleKeyPress = (val: string) => {
    setErrorMsg('');
    if (phase === 'create') {
      if (pin.length < 6) {
        const newPin = pin + val;
        setPin(newPin);
        if (newPin.length === 6) {
          setTimeout(() => {
            setPhase('confirm');
            setResetTrigger(prev => prev + 1);
          }, 250);
        }
      }
    } else {
      if (confirmPin.length < 6) {
        const newConfirm = confirmPin + val;
        setConfirmPin(newConfirm);
        if (newConfirm.length === 6) {
          if (pin === newConfirm) {
            handleRegister(newConfirm);
          } else {
            setErrorMsg('비밀번호가 일치하지 않습니다.');
            triggerShake();
            setTimeout(() => {
              setConfirmPin('');
              setPin('');
              setPhase('create');
              setResetTrigger(prev => prev + 1);
            }, 800);
          }
        }
      }
    }
  };

  const handleBackspace = () => {
    setErrorMsg('');
    if (phase === 'create') {
      setPin(prev => prev.slice(0, -1));
    } else {
      setConfirmPin(prev => prev.slice(0, -1));
    }
  };

  const handleRegister = async (finalPin: string) => {
    setIsLoading(true);
    setErrorMsg('');

    try {
      const response = await axiosInstance.post(`/auth/passkeys/pin?employeeId=${employeeId}`, {
        type: 'PIN',
        value: finalPin,
      });

      console.log('API Registration Success:', response.data);
      setIsLoading(false);
      // PIN 등록 성공 후 생체인증 등록 권유
      await promptBiometricRegistration();

    } catch (error: any) {
      console.error(error.response?.data || error.message);
      setIsLoading(false);
      
      const serverMsg = error.response?.data?.message || '서버와 통신 중 문제가 발생했습니다.';
      setErrorMsg(serverMsg);
      
      triggerShake();
    }
  };

  const promptBiometricRegistration = async () => {
    const rnBiometrics = new ReactNativeBiometrics();
    
    try {
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();
      
      if (available && biometryType === 'Biometrics') {
        Alert.alert(
          '지문 인증 등록',
          '지문 인식을 사용하여 더 간편하게 로그인하시겠습니까?',
          [
            { text: '나중에', onPress: () => onSuccess(), style: 'cancel' },
            { 
              text: '등록하기', 
              onPress: async () => {
                try {
                  const { publicKey } = await rnBiometrics.createKeys();
                  const deviceId = await DeviceInfo.getUniqueId();
                  const deviceName = await DeviceInfo.getDeviceName();
                  
                  await axiosInstance.post(`/auth/passkeys/biometric?employeeId=${employeeId}`, {
                    type: 'BIOMETRIC',
                    deviceId: deviceId,
                    credentialId: publicKey,
                    deviceName: deviceName
                  });
                  
                  Alert.alert('등록 완료', '지문 인식이 성공적으로 등록되었습니다.', [
                    { text: '확인', onPress: () => onSuccess() }
                  ]);
                } catch (err) {
                  console.error('Biometric Registration Error:', err);
                  onSuccess(); // 등록 실패해도 넘어가도록 처리
                }
              }
            }
          ]
        );
      } else {
        onSuccess();
      }
    } catch (err) {
      console.error('Biometric Availability Error:', err);
      onSuccess();
    }
  };

  const currentPin = phase === 'create' ? pin : confirmPin;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {phase === 'create' ? '결제 비밀번호 설정' : '비밀번호 재확인'}
          </Text>
          <Text style={styles.subtitle}>
            {phase === 'create'
              ? '안전한 결제를 위해 6자리 간편 비밀번호를 설정해주세요.'
              : '입력하신 6자리 비밀번호를 다시 한번 눌러주세요.'}
          </Text>
        </View>

        <Animated.View style={[styles.dotStage, { transform: [{ translateX: shakeAnim }] }]}>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const isFilled = currentPin.length > index;
            return <View key={index} style={[styles.dot, isFilled && styles.dotFilled]} />;
          })}
        </Animated.View>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
        {isLoading && <ActivityIndicator color="#4182FE" style={{ marginTop: 20 }} />}
      </View>

      <SecureKeypad
        onKeyPress={handleKeyPress}
        onBackspace={handleBackspace}
        shuffle={true}
        resetTrigger={resetTrigger}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  container: {
    flex: 1,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  header: {
    marginTop: 80,
    marginBottom: 64,
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#667085',
    textAlign: 'center',
    lineHeight: 24,
  },
  dotStage: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EAECF0',
  },
  dotFilled: {
    backgroundColor: '#4182FE',
  },
  errorText: {
    color: '#FF4D4F',
    fontSize: 14,
    marginTop: 32,
    textAlign: 'center',
    fontWeight: '500',
  },
});
