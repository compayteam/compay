'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { reviewReceipt } from '../api/review-receipt';
import { ReceiptReviewStatus, ReceiptStatus } from '../model/types';

interface ReceiptReviewPanelProps {
  receiptId: number;
  currentStatus: ReceiptStatus;
}

/**
 * 영수증 승인/반려를 처리하는 클라이언트 패널
 * @param {ReceiptReviewPanelProps} props - 영수증 ID, 현재 상태
 * @returns {JSX.Element} 검토 패널
 */
export const ReceiptReviewPanel = ({ receiptId, currentStatus }: ReceiptReviewPanelProps): React.ReactNode => {
  const router = useRouter();

  const maxCommentLength = 200;

  const [status, setStatus] = useState<ReceiptReviewStatus>('APPROVED');
  const [comment, setComment] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const isEditable = useMemo(
    () => currentStatus === 'PENDING' || currentStatus === 'FAILED',
    [currentStatus]
  );

  const handleSubmit = async (): Promise<void> => {
    if (!isEditable || isSubmitting) {
      return;
    }

    if (status === 'REJECTED' && comment.trim().length === 0) {
      setErrorMessage('반려 사유를 입력해 주세요.');
      return;
    }

    setErrorMessage('');
    setSuccessMessage('');
    setIsSubmitting(true);

    try {
      await reviewReceipt(receiptId, {
        status,
        comment: comment.trim() ? comment.trim() : undefined,
      });

      setSuccessMessage('검토 처리가 완료되었습니다.');
      setComment('');
      router.refresh();
    } catch {
      setErrorMessage('검토 처리에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
      <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
        <span className="text-blue-600">📝</span> 영수증 검토
      </h3>

      {!isEditable ? (
        <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-500">
          이미 검토가 완료된 영수증입니다.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">검토 결과</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStatus('APPROVED')}
                className={`h-10 rounded-lg border text-sm font-semibold transition-colors ${
                  status === 'APPROVED'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                승인
              </button>
              <button
                type="button"
                onClick={() => setStatus('REJECTED')}
                className={`h-10 rounded-lg border text-sm font-semibold transition-colors ${
                  status === 'REJECTED'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                반려
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">반려 사유</label>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={4}
              placeholder="반려 사유 또는 특이사항을 입력하세요."
              maxLength={maxCommentLength}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
            />
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>반려 시에는 사유 입력이 필수입니다.</span>
              <span className={comment.length >= 180 ? 'text-red-500 font-semibold' : ''}>
                {comment.length}/{maxCommentLength}
              </span>
            </div>
          </div>

          {errorMessage && (
            <p className="text-sm text-red-600">{errorMessage}</p>
          )}
          {successMessage && (
            <p className="text-sm text-green-600">{successMessage}</p>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full h-11 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? '처리 중...' : '검토 완료'}
          </button>
        </div>
      )}
    </section>
  );
};
