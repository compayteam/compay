# 정산 배치 작업 흐름 (Batch Process Flow)

이 문서는 `settlement-batch` 서비스의 정산 처리 전체 흐름을 설명합니다.

## 전체 아키텍처 및 흐름

정산 배치는 스프링 배치(Spring Batch)를 사용하여 총 3개의 Step으로 구성되어 있으며, 매일 지정된 시간에 실행됩니다.

```mermaid
graph TD
    Start([배치 시작]) --> Step1[Step 1: 트랜잭션 정산 처리<br/>Settlement Step]
    Step1 --> Step2[Step 2: 부서별 집계 및 검증<br/>Aggregation Step]
    Step2 --> Step3[Step 3: ERP 전송 파일 생성 및 업로드<br/>ERP Upload Step]
    Step3 --> End([배치 종료])

    subgraph "Step 1: 정산 처리 (Chunk-oriented)"
        S1_Read[Reader: APPROVED/COMPLETED 거래 조회] --> S1_Proc[Processor: 정책 위반 검증]
        S1_Proc --> S1_Write[Writer: 정산 결과 DB 저장]
    end

    subgraph "Step 2: 집계 및 검증 (Tasklet)"
        S2_Agg[부서별 카드 사용액 vs 사원별 사용액 합계 비교]
        S2_Agg --> S2_Log[불일치 시 에러 로그 기록]
    end

    subgraph "Step 3: ERP 업로드 (Tasklet)"
        S3_File[CSV 파일 생성<br/>일반/위반 건 분리] --> S3_S3[S3 버킷 업로드]
    end
```

## 상세 단계 설명

### 1단계: Settlement Step (정산 및 검증)
- **Reader**: `targetDate`(기본값: 전일)에 승인된 거래 중 아직 정산되지 않은(`settledAt IS NULL`) `APPROVED`, `COMPLETED` 상태의 거래를 100건 단위로 읽어옵니다.
- **Processor**: 각 거래에 대해 다음 정책 위반 여부를 검증합니다.
    - **부서 불일치**: 결제된 카드의 소속 부서와 사원의 소속 부서가 일치하는지 확인.
    - **누적 한도 초과**: 해당 요청(`Request`)에 대해 이미 정산된 금액과 현재 금액의 합이 요청 총액을 초과하는지 확인.
    - **OCR 검증**: 영수증(`Receipt`)의 총액 합계가 요청(`Request`) 총액과 일치하는지 확인.
    - **개인 결제 제외**: `isPersonal`이 `true`인 거래는 정책 검증을 스킵하고 바로 `SETTLED` 처리합니다.
- **Writer**: 검증 결과와 정산 시각을 포함한 `SettlementResult`를 DB에 저장하고, 원본 `Transaction`의 상태를 업데이트합니다.

### 2단계: Aggregation Step (집계 및 정합성 검증)
- `AggregationTasklet`을 통해 실행됩니다.
- DB 쿼리를 사용하여 다음 두 가지 합계를 부서별로 산출합니다.
    1. **카드 기준**: 부서에 등록된 법인카드로 결제된 총액.
    2. **사원 기준**: 해당 부서 소속 사원이 요청하여 결제된 총액.
- 두 합계가 일치하는지 확인하여 데이터 정합성을 검증하고 결과를 로그에 기록합니다.

### 3단계: ERP Upload Step (ERP 전송 및 S3 업로드)
- `ErpUploadTasklet`을 통해 실행됩니다.
- 당일 정산된 결과물들을 '정상 정산'과 '정책 위반' 건으로 분리하여 CSV 파일을 생성합니다.
- 생성된 파일은 AWS S3 버킷의 `erp-trans/YYYY/MM/prefix/` 경로로 업로드됩니다.
- 엑셀 한글 깨짐 방지를 위해 UTF-8 BOM을 적용합니다.

## 주요 상태 변화 (Transaction Status)
- `APPROVED` / `COMPLETED` -> `SETTLED` (정상 정산)
- `APPROVED` / `COMPLETED` -> `SETTLED_VIOLATION` (정책 위반 정산)
