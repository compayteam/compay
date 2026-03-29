import React, { useState } from 'react';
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
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/slices/authSlice';
import axiosInstance, { TokenStore } from '../api/axiosInstance';
import AsyncStorage from '@react-native-async-storage/async-storage';

const logoImage = require('../assets/icons/logo.png');

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const [loginIdStr, setLoginIdStr] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async () => {
    if (!loginIdStr || !password) {
      setErrorMsg('아이디와 비밀번호를 모두 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const response = await axiosInstance.post('/auth/login', {
        loginId: loginIdStr,
        password: password,
      });

      // Spring ApiResponse<LoginResponseDto> 형식에 맞춤
      // response.data 가 ApiResponse 이고, 그 안의 data 필드가 LoginResponseDto
      const result = response.data.data;
      TokenStore.accessToken = result.accessToken;

      // 토큰 저장
      try {
        await AsyncStorage.setItem('accessToken', result.accessToken);
      } catch (e) {
        console.warn('AsyncStorage setItem failed:', e);
      }

      setIsLoading(false);
      dispatch(
        loginSuccess({
          employeeId: result.employee.employeeId.toString(),
          loginId: result.employee.loginId,
          name: result.employee.name,
          companyName: result.employee.companyName,
          departmentName: result.employee.departmentName,
          accessToken: result.accessToken,
          isFirstLogin: result.employee.isFirstLogin,
          hasRegisteredCard: result.employee.hasRegisteredCard, // 카드 보유 여부 추가
          tempPassword: password, // 최초 로그인 비밀번호 변경 API에 사용할 용도로 임시 저장
        })
      );
    } catch (error: any) {
      console.error(error);
      setIsLoading(false);
      const serverMsg = error.response?.data?.message || '로그인에 실패했습니다. 아이디와 비밀번호를 확인해주세요.';
      setErrorMsg(serverMsg);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <KeyboardAvoidingView
        style={[styles.screen, { paddingTop: insets.top, backgroundColor: '#FFFFFF' }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={{ flex: 1, backgroundColor: '#FFFFFF' }}
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 28, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
              {/* Top Logo Section */}
              <View style={styles.logoContainer}>
                <Image source={logoImage} style={styles.logo} resizeMode="contain" />
              </View>

              {/* Form Content */}
              <View style={styles.formContainer}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>아이디</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="아이디를 입력하세요"
                    placeholderTextColor="#A0A0A0"
                    value={loginIdStr}
                    onChangeText={(text) => {
                      setLoginIdStr(text);
                      setErrorMsg('');
                    }}
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>비밀번호</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="비밀번호를 입력하세요"
                    placeholderTextColor="#A0A0A0"
                    secureTextEntry
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      setErrorMsg('');
                    }}
                  />
                </View>

                {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

                <TouchableOpacity
                  style={styles.loginButton}
                  onPress={handleLogin}
                  disabled={isLoading}
                  activeOpacity={0.8}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text style={styles.loginButtonText}>로그인하기</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 28,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 100,
    marginBottom: -10,
  },
  logo: {
    width: 240,
    height: 240,
    marginBottom: 0,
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
  loginButton: {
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
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
