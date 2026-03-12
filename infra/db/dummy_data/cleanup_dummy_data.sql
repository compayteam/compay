-- ComPay 더미 데이터 전용 특별 삭제 스크립트
-- 주의: 이 스크립트는 운영 환경이나 중요 데이터가 있는 곳에서 절대 실행하지 마세요.
-- 현재 스크립트는 '개발자가 넣은 진짜 테스트 데이터'는 보호하고, 파이썬 스크립트가 만든 '더미 데이터만' 타겟팅하여 지웁니다.

BEGIN;

-- 외래 키(Foreign Key) 제약 조건으로 인해 자식 테이블부터 순서대로 삭제합니다.
-- 서브쿼리를 사용하여 더미 사원(employee)들이 발생시킨 결제 내역만 콕 집어서 지웁니다.

-- 1. FDS 감지 로그 삭제 (더미 직원의 트랜잭션만)
DELETE FROM fds_log
WHERE employee_id IN (
    SELECT employee_id FROM employee 
    WHERE email LIKE '%@compay.com' AND name LIKE '%팀_사원%'
);

-- 2. 영수증 데이터 삭제 (더미 직원의 요청건만)
DELETE FROM receipt
WHERE request_id IN (
    SELECT request_id FROM request 
    WHERE employee_id IN (
        SELECT employee_id FROM employee 
        WHERE email LIKE '%@compay.com' AND name LIKE '%팀_사원%'
    )
);

-- 3. 결제 트랜잭션 삭제 (더미 직원의 요청건만)
DELETE FROM transaction
WHERE request_id IN (
    SELECT request_id FROM request 
    WHERE employee_id IN (
        SELECT employee_id FROM employee 
        WHERE email LIKE '%@compay.com' AND name LIKE '%팀_사원%'
    )
);

-- 4. 결제 요청(Request) 삭제 (더미 직원건만)
DELETE FROM request
WHERE employee_id IN (
    SELECT employee_id FROM employee 
    WHERE email LIKE '%@compay.com' AND name LIKE '%팀_사원%'
);

-- 5. 발급된 개인 카드 삭제 (더미 직원 소유만)
DELETE FROM card
WHERE employee_id IN (
    SELECT employee_id FROM employee 
    WHERE email LIKE '%@compay.com' AND name LIKE '%팀_사원%'
);

-- 5-1. 발급된 부서 공용 법인 카드 삭제
DELETE FROM card
WHERE card_name LIKE '% 공용 법인카드' AND employee_id IS NULL;

-- 6. 직원 한도 누적 데이터 삭제 (더미 직원건만)
DELETE FROM spending_limit
WHERE employee_id IN (
    SELECT employee_id FROM employee 
    WHERE email LIKE '%@compay.com' AND name LIKE '%팀_사원%'
);

-- 7. 더미 사원 계정 삭제 (admin 및 진짜 테스트 계정은 보호됨)
DELETE FROM employee 
WHERE email LIKE '%@compay.com' AND name LIKE '%팀_사원%';

-- 8. 더미 가맹점 삭제 (이름으로 하드코딩 매칭)
DELETE FROM merchant 
WHERE name IN ('스타벅스 선릉점', '맥도날드 테헤란로점', 'GS25 강남점', '강남 럭셔리바(주점)', '구내식당');

COMMIT;

-- * 참고: category, merchant_category 등은 시스템의 '메타데이터' 성격이 강하므로 
-- 어플리케이션 작동을 위해 지우지 않고 남겨두는 편이 좋습니다.
