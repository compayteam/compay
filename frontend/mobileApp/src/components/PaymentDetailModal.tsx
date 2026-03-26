import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import {
  getPresignedUrlForUpload,
  uploadImageToS3,
  saveReceiptToDb,
  getPresignedUrlForDownload,
  extractReceiptInfo,
} from '../services/receiptApi';
import { CloseIcon } from '../assets/icons';
import { getPaymentDetail, PaymentDetailResponse } from '../services/paymentApi';

interface PaymentDetailModalProps {
  visible: boolean;
  onClose: () => void;
  transactionIds: number[] | null;
}

export default function PaymentDetailModal({
  visible,
  onClose,
  transactionIds,
}: PaymentDetailModalProps) {
  const [detailData, setDetailData] = useState<PaymentDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // 영수증 관련 상태
  const [uploadingReceipt, setUploadingReceipt] = useState<boolean>(false);
  const [receiptImageUrl, setReceiptImageUrl] = useState<string | null>(null);

  // 새로운 OCR flow 상태
  const [extractedOcr, setExtractedOcr] = useState<any>(null);
  const [pendingReceiptImageUrl, setPendingReceiptImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (visible && transactionIds && transactionIds.length > 0) {
      fetchDetail();
    } else {
      // 모달이 닫히거나 id가 없으면 데이터 초기화
      setDetailData(null);
      setError(null);
      setReceiptImageUrl(null);
      setExtractedOcr(null);
      setPendingReceiptImageUrl(null);
    }
  }, [visible, transactionIds]);

  const fetchDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPaymentDetail(transactionIds!);
      setDetailData(data);
    } catch (err: any) {
      setError(err.message || '상세 내역을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadReceipt = async () => {
    if (!detailData) return;
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
      });

      if (result.didCancel || !result.assets || result.assets.length === 0) {
        return;
      }

      setUploadingReceipt(true);
      const asset = result.assets[0];
      const uri = asset.uri!;
      const mimeType = asset.type || 'image/jpeg';
      const extension = mimeType.split('/')[1] || 'jpg';
      const requestId = detailData.request_id;

      // 1. 업로드용 Presigned URL 발급
      const { presigned_url, image_url } = await getPresignedUrlForUpload(requestId, extension);

      // 2. S3에 직접 업로드
      await uploadImageToS3(presigned_url, uri, mimeType);

      // 3. OCR 추출
      const ocrResult = await extractReceiptInfo(requestId, image_url);
      
      setExtractedOcr(ocrResult);
      setPendingReceiptImageUrl(image_url);

    } catch (err: any) {
      Alert.alert('업로드 실패', err.message || '알 수 없는 오류가 발생했습니다.');
    } finally {
      setUploadingReceipt(false);
    }
  };

  const handleSaveReceipt = async () => {
    if (!detailData || !extractedOcr || !pendingReceiptImageUrl) return;
    
    setUploadingReceipt(true);
    try {
      const logData = extractedOcr.log_data || {};
      
      await saveReceiptToDb(
        detailData.request_id,
        pendingReceiptImageUrl,
        logData.merchant_name || '',
        logData.receipt_total_amount || 0,
        logData.access_date || '',
        JSON.stringify(extractedOcr)
      );

      Alert.alert('성공', '영수증이 등록되었습니다.', [{ text: '확인' }]);

      setExtractedOcr(null);
      setPendingReceiptImageUrl(null);
      fetchDetail();
    } catch (err: any) {
      Alert.alert('등록 실패', err.message || '알 수 없는 오류가 발생했습니다.');
    } finally {
      setUploadingReceipt(false);
    }
  };

  const handleRetakeReceipt = () => {
    setExtractedOcr(null);
    setPendingReceiptImageUrl(null);
    handleUploadReceipt();
  };

  const handleViewReceipt = async () => {
    if (!detailData) return;
    try {
      const { download_url } = await getPresignedUrlForDownload(detailData.request_id);
      setReceiptImageUrl(download_url);
    } catch (err: any) {
      Alert.alert('조회 실패', err.message || '영수증 불러오기에 실패했습니다.');
    }
  };

  // 총 금액 계산
  const totalAmount = detailData?.payments.reduce((sum, p) => sum + p.amount, 0) || 0;

  // 상태 한글화
  const getStatusText = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'COMPLETED') return '승인';
    if (s === 'REJECTED') return '거절';
    return '검토';
  };

  // 메서드 한글화 (임시 매핑)
  const getMethodText = (method: string) => {
    const m = method.toUpperCase();
    if (m === 'CORPORATE_CARD' || m.includes('CORP')) return '법인 카드';
    if (m === 'PERSONAL_CARD' || m.includes('PERSONAL')) return '개인 카드';
    return method;
  };

  // 첫 번째 결제 건의 승인 시간 사용
  const approvedAtStr =
    detailData?.payments?.[0]?.approved_at
      ? new Date(detailData.payments[0].approved_at).toLocaleString('ko-KR', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      : '-';

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* 헤더 */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>결제 상세</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.8}>
            <CloseIcon width={24} height={24} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#0052FF" />
            <Text style={styles.loadingText}>결제 상세 정보를 불러오는 중...</Text>
          </View>
        ) : error ? (
          <View style={styles.centerBox}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={fetchDetail}>
              <Text style={styles.retryBtnText}>다시 시도</Text>
            </TouchableOpacity>
          </View>
        ) : detailData ? (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* 상단 금액 섹션 */}
            <View style={styles.amountSection}>
              <Text style={styles.merchantName}>{detailData.merchant.merchant_name}</Text>
              <Text style={styles.totalAmount}>{totalAmount.toLocaleString()}원</Text>
            </View>

            <View style={styles.divider} />

            {/* 기본 정보 섹션 */}
            <View style={styles.infoSection}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>결제 일시</Text>
                <Text style={styles.infoValue}>{approvedAtStr}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>승인 상태</Text>
                <Text
                  style={[
                    styles.infoValue,
                    detailData.payments[0].status.toUpperCase() === 'COMPLETED' && styles.approvedText,
                  ]}
                >
                  {getStatusText(detailData.payments[0].status)}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* 결제 수단 섹션 (복합 결제 처리) */}
            <View style={styles.infoSection}>
              <Text style={styles.sectionTitle}>
                {detailData.payments.length > 1 ? '복합 결제 수단' : '결제 수단'}
              </Text>
              {detailData.payments.map((payment, index) => (
                <View key={payment.transaction_id || index} style={styles.methodRow}>
                  <View style={styles.methodLabelWrap}>
                    <Text style={styles.methodLabel}>{getMethodText(payment.payment_method)}</Text>
                    {payment.is_personal && (
                      <View style={styles.personalBadge}>
                        <Text style={styles.personalBadgeText}>개인 결제</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.methodAmount}>{payment.amount.toLocaleString()}원</Text>
                </View>
              ))}
            </View>

            <View style={styles.divider} />

            {/* 기타 정보 섹션 */}
            <View style={styles.infoSection}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>요청자</Text>
                <Text style={styles.infoValue}>
                  {detailData.employee.name} ({detailData.employee.department})
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>요청 번호</Text>
                <Text style={styles.infoValue}>{detailData.request_id}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>가맹점 번호</Text>
                <Text style={styles.infoValue}>{detailData.merchant.merchant_id}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* 영수증 섹션 */}
            <View style={styles.infoSection}>
              <Text style={styles.sectionTitle}>영수증</Text>

              {extractedOcr ? (
                <View style={styles.ocrConfirmBox}>
                  <Text style={styles.ocrConfirmTitle}>영수증 정보 확인</Text>
                  
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>가맹점</Text>
                    <Text style={styles.infoValue}>{extractedOcr.log_data?.merchant_name || '-'}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>총 금액</Text>
                    <Text style={styles.infoValue}>{extractedOcr.log_data?.receipt_total_amount?.toLocaleString() || '0'}원</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>승인 일시</Text>
                    <Text style={styles.infoValue}>{extractedOcr.log_data?.access_date || '-'}</Text>
                  </View>

                  <View style={styles.actionRow}>
                    <TouchableOpacity style={[styles.actionBtn, styles.flex1, styles.retakeBtn]} onPress={handleRetakeReceipt}>
                      <Text style={[styles.actionBtnText, styles.retakeBtnText]}>다시 찍기</Text>
                    </TouchableOpacity>
                    <View style={{ width: 12 }} />
                    <TouchableOpacity style={[styles.actionBtn, styles.flex1, styles.saveConfirmBtn]} onPress={handleSaveReceipt}>
                      {uploadingReceipt ? <ActivityIndicator size="small" color="#FFF" /> : <Text style={[styles.actionBtnText, styles.saveBtnText]}>저장하기</Text>}
                    </TouchableOpacity>
                  </View>
                </View>
              ) : !detailData.receipt ? (
                <View style={styles.receiptActionBox}>
                  {uploadingReceipt ? (
                    <ActivityIndicator size="small" color="#0052FF" />
                  ) : (
                    <TouchableOpacity style={styles.actionBtn} onPress={handleUploadReceipt}>
                      <Text style={styles.actionBtnText}>영수증 등록</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                <View style={styles.receiptActionBox}>
                  {receiptImageUrl ? (
                    <View style={styles.receiptImageBox}>
                       <Image source={{ uri: receiptImageUrl }} style={styles.receiptImage} resizeMode="contain" />
                       <TouchableOpacity style={[styles.actionBtn, styles.closeReceiptBtn]} onPress={() => setReceiptImageUrl(null)}>
                         <Text style={[styles.actionBtnText, styles.closeReceiptBtnText]}>영수증 닫기</Text>
                       </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity style={styles.actionBtn} onPress={handleViewReceipt}>
                       <Text style={styles.actionBtnText}>영수증 보기</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          </ScrollView>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    position: 'relative',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  closeBtn: {
    position: 'absolute',
    right: 16,
    padding: 4,
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#888888',
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#0052FF',
    borderRadius: 8,
  },
  retryBtnText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  amountSection: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  merchantName: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  divider: {
    height: 8,
    backgroundColor: '#F8F9FA',
  },
  infoSection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888888',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 15,
    color: '#888888',
  },
  infoValue: {
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  approvedText: {
    color: '#0052FF',
    fontWeight: '700',
  },
  methodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  methodLabel: {
    fontSize: 16,
    color: '#1A1A1A',
  },
  methodLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  personalBadge: {
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#FFD6D6',
  },
  personalBadgeText: {
    fontSize: 12,
    color: '#FF4D4F',
    fontWeight: '600',
  },
  methodAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  receiptActionBox: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  actionBtn: {
    backgroundColor: '#F0F4FF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0052FF',
    width: '100%',
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#0052FF',
    fontWeight: '600',
    fontSize: 15,
  },
  receiptImageBox: {
    width: '100%',
    alignItems: 'center',
  },
  receiptImage: {
    width: '100%',
    height: 400,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EAECF0',
    marginBottom: 16,
  },
  closeReceiptBtn: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EAECF0',
  },
  closeReceiptBtnText: {
    color: '#666666',
  },
  ocrConfirmBox: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EAECF0',
  },
  ocrConfirmTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
    textAlign: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  flex1: {
    flex: 1,
  },
  retakeBtn: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D0D5DD',
  },
  retakeBtnText: {
    color: '#344054',
  },
  saveConfirmBtn: {
    backgroundColor: '#0052FF',
  },
  saveBtnText: {
    color: '#FFFFFF',
  },
});
