import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

interface AutoPaymentConsentModalProps {
  visible: boolean;
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function AutoPaymentConsentModal({
  visible,
  isLoading,
  onConfirm,
  onCancel,
}: AutoPaymentConsentModalProps) {
  const [isConsented, setIsConsented] = useState(false);

  const handleCancel = () => {
    setIsConsented(false);
    onCancel();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>자동결제 동의</Text>
            <Text style={styles.subtitle}>
              등록하신 개인 카드를 자동결제에 사용하기 위해{'\n'}
              아래 내용을 확인하고 동의해 주세요.
            </Text>
          </View>

          {/* 동의 내용 */}
          <View style={styles.consentBox}>
            <Text style={styles.consentTitle}>개인 카드 자동결제 서비스 이용 동의</Text>
            <Text style={styles.consentBody}>
              {`• 등록된 카드는 법인 카드 한도 초과 시 개인 결제 수단으로 자동 사용됩니다.\n• 결제 내역은 영수증으로 발급되며 추후 정산에 활용됩니다.\n• 동의 후 언제든지 카드 등록을 해제할 수 있습니다.`}
            </Text>
          </View>

          {/* 체크박스 */}
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setIsConsented(prev => !prev)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, isConsented && styles.checkboxChecked]}>
              {isConsented && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxLabel}>
              위 내용을 확인하고 자동결제 사용에 동의합니다.
            </Text>
          </TouchableOpacity>

          {/* 버튼 영역 */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancel}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelButtonText}>취소</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.confirmButton, !isConsented && styles.confirmButtonDisabled]}
              onPress={onConfirm}
              disabled={!isConsented || isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.confirmButtonText}>카드 등록하기</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 36,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#667085',
    lineHeight: 22,
  },
  consentBox: {
    backgroundColor: '#F8FAFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  consentTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#344054',
    marginBottom: 10,
  },
  consentBody: {
    fontSize: 13,
    color: '#475467',
    lineHeight: 22,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D0D5DD',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#4182FE',
    borderColor: '#4182FE',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: '#344054',
    fontWeight: '500',
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#F2F4F7',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#344054',
  },
  confirmButton: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#4182FE',
  },
  confirmButtonDisabled: {
    backgroundColor: '#A0C4FF',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
