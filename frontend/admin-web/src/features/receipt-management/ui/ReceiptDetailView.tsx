import React from 'react';
import { Badge } from '@/shared/ui/badge/badge';
import { getReceiptStatusLabel, ReceiptDetail } from '../model/types';

interface ReceiptDetailViewProps {
  data: ReceiptDetail;
  children?: React.ReactNode;
}

/**
 * 영수증 상세 내역을 보여주는 뷰 컴포넌트
 * @param {ReceiptDetailViewProps} props - 상세 데이터, 우측 패널
 * @returns {JSX.Element} 영수증 상세 뷰
 */
export const ReceiptDetailView = ({ data, children }: ReceiptDetailViewProps): React.ReactNode => {
  const isPlaceholderImage =
    !data.receipt_image_url ||
    data.receipt_image_url.includes('dummy') ||
    data.receipt_image_url.includes('placeholder');

  const formatNumber = (value: unknown): string => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed.toLocaleString() : '-';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 왼쪽: 영수증 정보, 이미지, 품목 */}
      <div className="lg:col-span-2 space-y-6">
        <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-sm font-bold text-blue-600 mb-1">영수증 #{data.receipt_id}</p>
              <h2 className="text-3xl font-bold text-gray-900">
                {data.amount.toLocaleString()} <span className="text-xl font-medium text-gray-500">원</span>
              </h2>
            </div>
            <Badge variant={data.receipt_status}>
              {getReceiptStatusLabel(data.receipt_status)}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gray-50 pt-8">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">제출일시</p>
              <p className="text-gray-900 font-semibold">
                {data.submitted_at ? new Date(data.submitted_at).toLocaleString('ko-KR') : '-'}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">가맹점</p>
              <p className="text-gray-900 font-semibold">{data.merchant_name || '-'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">결제 ID</p>
              <p className="text-gray-900 font-semibold">#{data.transaction_id}</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-8 py-5 border-b border-gray-50 bg-gray-50/30">
            <h3 className="font-bold text-gray-900">영수증 이미지</h3>
          </div>
          <div className="p-8">
            {isPlaceholderImage ? (
              <div className="w-full max-h-[520px] aspect-[4/3] rounded-xl border border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center text-gray-400">
                <span className="text-3xl">🧾</span>
                <p className="mt-2 text-sm font-medium">등록된 영수증 이미지가 없습니다.</p>
                <p className="text-xs">추후 실제 이미지로 대체됩니다.</p>
              </div>
            ) : (
              <img
                src={data.receipt_image_url}
                alt={`영수증-${data.receipt_id}`}
                className="w-full max-h-[520px] object-contain rounded-xl border border-gray-100"
                loading="lazy"
              />
            )}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-8 py-5 border-b border-gray-50 bg-gray-50/30">
            <h3 className="font-bold text-gray-900">OCR 추출 결과</h3>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">가맹점</p>
              <p className="text-gray-900 font-semibold">{data.ocr_result?.merchant ?? '-'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">일자</p>
              <p className="text-gray-900 font-semibold">{data.ocr_result?.date ?? '-'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">합계</p>
              <p className="text-gray-900 font-semibold">
                {typeof data.ocr_result?.total === 'number'
                  ? data.ocr_result.total.toLocaleString()
                  : '-'}
              </p>
            </div>
          </div>
        </section>

        {/* OCR Raw Text Section */}
        {data.raw_text && (
          <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="px-8 py-5 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">영수증 원문 (OCR)</h3>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">참고용 데이터</span>
            </div>
            <div className="p-8 bg-gray-50 flex justify-center border-t border-gray-50">
              <div 
                className="bg-white p-6 shadow-sm border border-gray-200 font-mono text-xs sm:text-sm text-gray-700 whitespace-pre-wrap leading-relaxed max-w-sm w-full font-medium"
                style={{
                  backgroundImage: 'radial-gradient(circle, #f3f4f6 2px, transparent 2.5px)',
                  backgroundSize: '10px 10px',
                  backgroundPosition: '0 0'
                }}
              >
                {data.raw_text}
              </div>
            </div>
          </section>
        )}

        <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-8 py-5 border-b border-gray-50 bg-gray-50/30">
            <h3 className="font-bold text-gray-900">품목 내역</h3>
          </div>
          <div className="p-8">
            {data.items.length === 0 ? (
              <div className="py-10 text-center text-gray-400">품목 내역이 없습니다.</div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-gray-100">
                    <th className="pb-4 text-sm font-medium text-gray-400">품목명</th>
                    <th className="pb-4 text-sm font-medium text-gray-400 text-center">수량</th>
                    <th className="pb-4 text-sm font-medium text-gray-400 text-right">단가</th>
                    <th className="pb-4 text-sm font-medium text-gray-400 text-right">금액</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.items.map((item, index) => (
                    <tr key={`${item.item_name}-${index}`}>
                      <td className="py-4 font-medium text-gray-900">{item.item_name}</td>
                      <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                      <td className="py-4 text-right text-gray-600 font-mono">
                        {formatNumber(item.unit_price)}
                      </td>
                      <td className="py-4 text-right font-bold text-gray-900 font-mono">
                        {formatNumber(Number(item.unit_price) * Number(item.quantity))}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="pt-6 text-right font-medium text-gray-500">합계</td>
                    <td className="pt-6 text-right text-xl font-bold text-blue-600 font-mono">
                      {data.amount.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            )}
          </div>
        </section>
      </div>

      {/* 오른쪽: 사원 정보 + 검토 패널 */}
      <div className="space-y-6">
        <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="text-blue-600">👤</span> 제출자 정보
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-gray-400 font-medium text-sm">성함</span>
              <span className="text-gray-900 font-bold">{data.employee.name}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-gray-400 font-medium text-sm">사번</span>
              <span className="text-gray-900 font-semibold">{data.employee.employee_id}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-400 font-medium text-sm">부서</span>
              <Badge variant={data.employee.department as any}>{data.employee.department}</Badge>
            </div>
          </div>
        </section>

        {children}
      </div>
    </div>
  );
};
