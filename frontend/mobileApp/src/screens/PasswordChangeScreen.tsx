import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { passwordChanged } from '../store/slices/authSlice';
import { RootState } from '../store';
import axiosInstance from '../api/axiosInstance';

const logoImage = require('../assets/icons/logo.png');

interface PasswordChangeScreenProps {
  onSuccess?: () => void;
}

export default function PasswordChangeScreen({ onSuccess }: PasswordChangeScreenProps = {}) {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { loginId, tempPassword } = useSelector((state: RootState) => state.auth);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [showToast, setShowToast] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(3000),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowToast(false);
    });
  }, [fadeAnim]);

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      setErrorMsg('모든 필드를 입력해주세요.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('비밀번호가 일치하지 않습니다.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const response = await axiosInstance.put('/auth/first-password', {
        loginId,
        tempPassword,
        newPassword,
        newPasswordConfirm: confirmPassword,
      });
      console.log('Password Change Success:', response.data);
      
      setIsLoading(false);
      if (onSuccess) {
        onSuccess();
      } else {
        dispatch(passwordChanged());
      }
    } catch (error: any) {
      console.error(error);
      setIsLoading(false);
      const serverMsg = error.response?.data?.message || '비밀번호 변경에 실패했습니다.';
      setErrorMsg(serverMsg);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={[styles.screen, { paddingTop: insets.top }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          {/* Top Logo Section */}
          <View style={styles.logoContainer}>
            <Image source={logoImage} style={styles.logo} resizeMode="contain" />
          </View>

          {/* Form Content */}
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>새 비밀번호</Text>
              <TextInput
                style={styles.input}
                placeholder="새 비밀번호 입력"
                placeholderTextColor="#A0A0A0"
                secureTextEntry
                value={newPassword}
                onChangeText={(text) => {
                  setNewPassword(text);
                  setErrorMsg('');
                }}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>새 비밀번호 확인</Text>
              <TextInput
                style={styles.input}
                placeholder="새 비밀번호 다시 입력"
                placeholderTextColor="#A0A0A0"
                secureTextEntry
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  setErrorMsg('');
                }}
              />
            </View>

            {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleChangePassword}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.submitButtonText}>{onSuccess ? '다음' : '변경 완료 및 시작'}</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Toast Message */}
          {showToast && (
            <Animated.View style={[styles.toastContainer, { opacity: fadeAnim }]}>
              <Text style={styles.toastText}>
                안전한 사용을 위해 새 비밀번호를 설정해주세요.
              </Text>
            </Animated.View>
          )}
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 28,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 10,
  },
  logo: {
    width: 240,
    height: 240,
    marginBottom: 0,
  },
  toastContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(52, 64, 84, 0.65)',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    zIndex: 1000,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    fontWeight: '500',
  },
  formContainer: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344054',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 15,
    color: '#101828',
    borderWidth: 1,
    borderColor: '#EAECF0',
  },
  errorText: {
    color: '#FF4D4F',
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#4182FE',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#4182FE',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
