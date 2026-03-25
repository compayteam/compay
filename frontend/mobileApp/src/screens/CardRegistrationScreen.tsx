import React, { useState, useRef, useEffect } from 'react';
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
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SecureKeypad from '../components/SecureKeypad';

interface CardRegistrationScreenProps {
  onSuccess: () => void;
}

type FieldType = 'cardNumber' | 'expiry' | 'cvc' | 'password';

export default function CardRegistrationScreen({ onSuccess }: CardRegistrationScreenProps) {
  const insets = useSafeAreaInsets();

  const [focusedField, setFocusedField] = useState<FieldType>('cardNumber');
  const [isSecureKeyboardVisible, setIsSecureKeyboardVisible] = useState(false);
  const [keypadResetTrigger, setKeypadResetTrigger] = useState(0);

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardPassword, setCardPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const cardNumberRef = useRef<TextInput>(null);
  const expiryRef = useRef<TextInput>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    // 최초 진입 시 카드 번호 입력칸에 포커스
    const timeout = setTimeout(() => {
      cardNumberRef.current?.focus();
    }, 400);
    return () => clearTimeout(timeout);
  }, []);

  // 보안 키패드가 켜지거나, cvc/password로 넘어갈 때 자동으로 아래로 스크롤 및 키패드 셔플
  useEffect(() => {
    if (focusedField === 'cvc' || focusedField === 'password') {
      const timeout = setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [focusedField, isSecureKeyboardVisible]);

  useEffect(() => {
    if (isSecureKeyboardVisible) {
      setKeypadResetTrigger(prev => prev + 1);
    }
  }, [focusedField, isSecureKeyboardVisible]);

  const handleCardNumberChange = (text: string) => {
    let formatted = text.replace(/[^0-9]/g, '');
    if (formatted.length > 0) {
      formatted = formatted.match(/.{1,4}/g)?.join('-') || formatted;
    }

    setCardNumber(formatted);
    setErrorMsg('');

    if (formatted.replace(/-/g, '').length >= 16) {
      setFocusedField('expiry');
      expiryRef.current?.focus();
    }
  };

  const handleExpiryChange = (text: string) => {
    let formatted = text.replace(/[^0-9]/g, '');
    if (formatted.length > 2) {
      formatted = formatted.substring(0, 2) + '/' + formatted.substring(2);
    }

    setExpiry(formatted);
    setErrorMsg('');
  };

  const handleSecureKeyPress = (val: string) => {
    setErrorMsg('');
    if (focusedField === 'cvc') {
      if (cvc.length < 3) {
        const newCvc = cvc + val;
        setCvc(newCvc);
        if (newCvc.length === 3) setFocusedField('password');
      }
    } else if (focusedField === 'password') {
      if (cardPassword.length < 2) {
        setCardPassword(cardPassword + val);
      }
    }
  };

  const handleSecureBackspace = () => {
    setErrorMsg('');
    if (focusedField === 'cvc') {
      if (cvc.length === 0) {
        setIsSecureKeyboardVisible(false);
        setFocusedField('expiry');
        expiryRef.current?.focus();
      } else {
        setCvc(cvc.slice(0, -1));
      }
    } else if (focusedField === 'password') {
      if (cardPassword.length === 0) {
        setFocusedField('cvc');
      } else {
        setCardPassword(cardPassword.slice(0, -1));
      }
    }
  };

  const handleRegister = () => {
    if (cardNumber.replace(/-/g, '').length < 15 || expiry.length < 5 || cvc.length < 3 || cardPassword.length < 2) {
      setErrorMsg('모든 정보를 정확하게 입력해주세요.');
      return;
    }
    setIsLoading(true);
    setErrorMsg('');
    setTimeout(() => {
      setIsLoading(false);
      onSuccess();
    }, 1200);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContainer}
          bounces={false}
          keyboardShouldPersistTaps="handled"
        >

          <View style={styles.header}>
            <Text style={styles.title}>내 카드 등록</Text>
            <Text style={styles.subtitle}>결제에 사용할 카드를 등록해주세요.</Text>
          </View>

          {/* Visual Card Preview */}
          <View style={styles.cardPreview}>
            <View style={styles.cardChip} />
            <Text style={styles.previewCardNumber}>
              {cardNumber ? cardNumber : '•••• •••• •••• ••••'}
            </Text>
            <View style={styles.previewFooter}>
              <Text style={styles.previewText}>MEMBER SINCE</Text>
              <Text style={styles.previewExpiry}>{expiry ? expiry : 'MM/YY'}</Text>
            </View>
          </View>

          <View style={styles.formContainer}>
            {/* 1. 카드 번호 (Native) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>카드 번호</Text>
              <TextInput
                ref={cardNumberRef}
                style={[styles.input, focusedField === 'cardNumber' && !isSecureKeyboardVisible && styles.inputActive]}
                placeholder="0000-0000-0000-0000"
                placeholderTextColor="#D0D5DD"
                keyboardType="number-pad"
                maxLength={19}
                value={cardNumber}
                onChangeText={handleCardNumberChange}
                onFocus={() => {
                  if (isTransitioningRef.current) return;
                  setFocusedField('cardNumber');
                  setIsSecureKeyboardVisible(false);
                }}
              />
            </View>

            <View style={styles.rowGroup}>
              {/* 2. 유효기간 (Native) */}
              <View style={[styles.inputGroup, { flex: 1, marginRight: 16 }]}>
                <Text style={styles.label}>유효기간</Text>
                <TextInput
                  ref={expiryRef}
                  style={[styles.input, focusedField === 'expiry' && !isSecureKeyboardVisible && styles.inputActive]}
                  placeholder="MM/YY"
                  placeholderTextColor="#D0D5DD"
                  keyboardType="number-pad"
                  maxLength={5}
                  value={expiry}
                  onChangeText={handleExpiryChange}
                  onFocus={() => {
                    if (isTransitioningRef.current) return;
                    setFocusedField('expiry');
                    setIsSecureKeyboardVisible(false);
                  }}
                />
              </View>

              {/* 3. CVC (Secure) */}
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>CVC 3자리</Text>
                <TouchableOpacity
                  style={[styles.input, focusedField === 'cvc' && isSecureKeyboardVisible && styles.inputActive]}
                  onPress={() => {
                    cardNumberRef.current?.blur();
                    expiryRef.current?.blur();
                    Keyboard.dismiss();
                    setFocusedField('cvc');
                    setIsSecureKeyboardVisible(true);
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.inputText,
                    cvc.length === 0 && styles.inputPlaceholder,
                    cvc.length > 0 && styles.secureTextSpacing
                  ]}>
                    {cvc.length > 0 ? cvc.replace(/./g, '•') : '000'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* 4. 비밀번호 (Secure) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>비밀번호 앞 2자리</Text>
              <TouchableOpacity
                style={[styles.input, focusedField === 'password' && isSecureKeyboardVisible && styles.inputActive]}
                onPress={() => {
                  cardNumberRef.current?.blur();
                  expiryRef.current?.blur();
                  Keyboard.dismiss();
                  setFocusedField('password');
                  setIsSecureKeyboardVisible(true);
                }}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.inputText,
                  cardPassword.length === 0 && styles.inputPlaceholder,
                  cardPassword.length > 0 && styles.secureTextSpacing
                ]}>
                  {cardPassword.length > 0 ? cardPassword.replace(/./g, '•') : '••'}
                </Text>
              </TouchableOpacity>
            </View>

            {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

            <TouchableOpacity
              style={[
                styles.submitButton,
                (cardNumber.length < 15 || expiry.length < 5 || cvc.length < 3 || cardPassword.length < 2) && styles.submitButtonDisabled
              ]}
              onPress={handleRegister}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.submitButtonText}>확인</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* 보안 키보드 */}
      {isSecureKeyboardVisible && (
        <SecureKeypad
          onKeyPress={handleSecureKeyPress}
          onBackspace={handleSecureBackspace}
          shuffle={true}
          resetTrigger={keypadResetTrigger}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF', justifyContent: 'space-between' },
  container: { flex: 1 },
  scrollContainer: { flexGrow: 1, paddingHorizontal: 28, paddingBottom: 24 },
  header: { marginTop: 40, marginBottom: 24 },
  title: { fontSize: 26, fontWeight: '700', color: '#101828', marginBottom: 12 },
  subtitle: { fontSize: 16, color: '#667085', lineHeight: 24 },

  cardPreview: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 24,
    marginBottom: 36,
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
    minHeight: 180,
    justifyContent: 'space-between',
  },
  cardChip: {
    width: 44,
    height: 32,
    backgroundColor: '#E2E8F0',
    borderRadius: 6,
    opacity: 0.8,
  },
  previewCardNumber: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 2,
    marginTop: 24,
  },
  previewFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 16,
  },
  previewText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
  previewExpiry: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 1,
  },

  formContainer: { width: '100%' },
  rowGroup: { flexDirection: 'row', justifyContent: 'space-between' },
  inputGroup: { marginBottom: 24 },
  label: { fontSize: 13, fontWeight: '600', color: '#475467', marginBottom: 10 },
  input: {
    borderBottomWidth: 1.5,
    borderColor: '#E4E7EC',
    paddingVertical: 12,
  },
  inputActive: {
    borderColor: '#4182FE',
  },
  inputText: {
    fontSize: 18,
    color: '#101828',
    fontWeight: '500',
  },
  inputPlaceholder: {
    color: '#D0D5DD',
  },
  secureTextSpacing: {
    letterSpacing: 8,
  },
  errorText: { color: '#FF4D4F', fontSize: 14, marginTop: 8, textAlign: 'center', fontWeight: '500' },
  submitButton: {
    backgroundColor: '#4182FE',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  submitButtonDisabled: {
    backgroundColor: '#A0C4FF',
  },
  submitButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});
