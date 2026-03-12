import os
from datetime import datetime, timedelta

def main():
    # 파일 생성 위치: 스크립트 실행 위치 기준
    output_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dummy_data.sql')
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write("-- ComPay 더미 데이터 (시나리오 기반 생성)\n\n")

        # 1. Company
        f.write("-- 1. company\n")
        f.write("INSERT INTO company (company_id, name, business_registration_number, address, phone, latitude, longitude) VALUES\n")
        f.write("(1, '컴페이 주식회사', '123-45-67890', '서울 강남구 테헤란로 123', '02-1234-5678', 37.500000, 127.036000);\n\n")

        # 2. Department
        f.write("-- 2. department\n")
        depts = [(1, 'IT개발팀'), (2, '영업팀'), (3, '인사팀'), (4, '마케팅팀')]
        dept_vals = [f"({d[0]}, 1, '{d[1]}')" for d in depts]
        f.write("INSERT INTO department (department_id, company_id, name) VALUES\n" + ",\n".join(dept_vals) + ";\n\n")

        # 3. Category & Merchant
        f.write("-- 3. category, merchant_category, merchant\n")
        f.write("INSERT INTO category (category_id, name, category_code) VALUES\n(1, '식대', 'FOOD'),\n(2, '교통', 'TRANSPORT'),\n(3, '접대', 'ENTERTAIN');\n\n")
        f.write("INSERT INTO merchant_category (mcc_id, code, name) VALUES\n(1, '5812', 'Restaurant'),\n(2, '5814', 'Fast Food'),\n(3, '5499', 'Convenience'),\n(4, '5813', 'Bar');\n\n")
        
        merchants = [
            "(1, '스타벅스 선릉점', '111-22-33333', 1)",
            "(2, '맥도날드 테헤란로점', '111-22-33334', 2)",
            "(3, 'GS25 강남점', '111-22-33335', 3)",
            "(4, '강남 럭셔리바(주점)', '111-22-33336', 4)", # FDS용
            "(5, '구내식당', '111-22-33337', 1)"
        ]
        f.write("INSERT INTO merchant (merchant_id, name, business_number, mcc_id) VALUES\n" + ",\n".join(merchants) + ";\n\n")

        # 4. Employee & Limit
        f.write("-- 4. employee & spending_limit\n")
        emp_vals, limit_vals = [], []
        emp_id = 1
        for d in depts:
            for i in range(10): # 부서별 10명
                emp_name = f"{d[1]}_사원{i+1}"
                emp_vals.append(f"({emp_id}, 1, {d[0]}, 'user{emp_id}', 'hash_pw_{emp_id}', '{emp_name}', 'user{emp_id}@compay.com', '사원', 'ACTIVE')")
                # 일부 사원은 일일 한도 소진 (13000원), 일부는 미소진 (0원 또는 일부 금액)
                # 월간 누적액은 일일 사용액보다 훨씬 큰 현실적인 금액으로 셋팅
                import random
                if emp_id % 3 == 0:
                    daily_used = 13000   # 한도 꽉 참
                elif emp_id % 3 == 1:
                    daily_used = 0       # 한도 아예 안 씀
                else:
                    daily_used = 8000    # 한도 일부만 씀
                
                # 월간 사용액은 최소 daily_used 보다는 크고 300,000 보단 작거나 같게
                monthly_used = random.randint(daily_used + 50000, 290000)
                
                limit_vals.append(f"({emp_id}, 1, 13000, 300000, {daily_used}, {monthly_used})")
                emp_id += 1
                
        f.write("INSERT INTO employee (employee_id, company_id, department_id, login_id, password_hash, name, email, position, status) VALUES\n" + ",\n".join(emp_vals) + ";\n\n")
        f.write("INSERT INTO spending_limit (employee_id, category_id, daily_limit, monthly_limit, daily_used, monthly_used) VALUES\n" + ",\n".join(limit_vals) + ";\n\n")

        # 5. Card
        f.write("-- 5. card\n")
        card_vals = []
        card_id = 1
        corp_cards = {}
        # 부서 법인카드
        for d in depts:
            owner_id = (d[0]-1)*10 + 1
            card_vals.append(f"({card_id}, {d[0]}, NULL, '{d[1]} 공용 법인카드', 'ENC_CORP_{d[0]}', '12/29', '123', 'ACTIVE')")
            corp_cards[d[0]] = card_id
            card_id += 1
            
        personal_cards = {}
        # 사원 개인카드
        for eid in range(1, 41):
            dept_id = (eid - 1) // 10 + 1
            card_vals.append(f"({card_id}, {dept_id}, {eid}, '개인 체크카드_{eid}', 'ENC_PER_{eid}', '12/29', '123', 'ACTIVE')")
            personal_cards[eid] = card_id
            card_id += 1

        f.write("INSERT INTO card (card_id, department_id, employee_id, card_name, card_number_enc, expiry_date_enc, cvc_enc, status) VALUES\n" + ",\n".join(card_vals) + ";\n\n")

        # 6. Request & Transaction & Receipt & FDS (시나리오 결제)
        f.write("-- 6. request, transaction, receipt, fds_log\n")
        req_id = 1; txn_id = 1; rcp_id = 1; fds_id = 1
        req_vals, txn_vals, rcp_vals, fds_vals = [], [], [], []
        
        base_time = datetime.now() - timedelta(days=2) # 2일 전
        
        for eid in range(1, 41):
            dept_id = (eid - 1) // 10 + 1
            c_card = corp_cards[dept_id]
            p_card = personal_cards[eid]
            time_str = base_time.strftime('%Y-%m-%d %H:%M:%S')
            
            # [시나리오 1] 한도 내 정상결제 (구내식당 9000원)
            req_vals.append(f"({req_id}, {eid}, 5, 1, 9000, 'COMPLETED')")
            txn_vals.append(f"({txn_id}, {req_id}, {c_card}, 9000, 'APPROVED', '{time_str}', FALSE)")
            rcp_vals.append(f"({rcp_id}, {req_id}, 'https://s3.compay/rcp_{rcp_id}.jpg', 'SUCCESS', '구내식당', 9000)")
            req_id += 1; txn_id += 1; rcp_id += 1
            
            # [시나리오 2] 한도 초과 복합결제 (스타벅스 15000원 -> 법인 13000 + 개인 2000)
            req_vals.append(f"({req_id}, {eid}, 1, 1, 15000, 'COMPLETED')")
            txn_vals.append(f"({txn_id}, {req_id}, {c_card}, 13000, 'APPROVED', '{time_str}', FALSE)")
            txn_id += 1
            txn_vals.append(f"({txn_id}, {req_id}, {p_card}, 2000, 'APPROVED', '{time_str}', TRUE)")
            txn_id += 1
            rcp_vals.append(f"({rcp_id}, {req_id}, 'https://s3.compay/rcp_{rcp_id}.jpg', 'SUCCESS', '스타벅스 선릉점', 15000)")
            req_id += 1; rcp_id += 1

            # [시나리오 3] 한도 소진 후 전액 개인결제 (맥도날드 7000원), OCR 실패 모의
            req_vals.append(f"({req_id}, {eid}, 2, 1, 7000, 'COMPLETED')")
            txn_vals.append(f"({txn_id}, {req_id}, {p_card}, 7000, 'APPROVED', '{time_str}', TRUE)")
            txn_id += 1
            rcp_vals.append(f"({rcp_id}, {req_id}, 'https://s3.compay/rcp_{rcp_id}.jpg', 'FAILED', '맥도날드 테헤란로점', 7000)")
            req_id += 1; rcp_id += 1

            # [시나리오 4] FDS 탐지 (특정인만 심야 주점 결제 시도 -> 취소/거절됨)
            if eid % 10 == 1: # 각 부서 1번 사원들만
                req_vals.append(f"({req_id}, {eid}, 4, 3, 120000, 'COMPLETED')") # 주점결제
                txn_vals.append(f"({txn_id}, {req_id}, {c_card}, 120000, 'REJECTED', '{time_str}', FALSE)")
                fds_vals.append(f"({fds_id}, {txn_id}, {eid}, 'BLOCKED_MCC', 'HIGH', '제한된 업종(주점) 결제 시도 감지', 120000)")
                fds_id += 1; txn_id += 1; req_id += 1

        f.write("INSERT INTO request (request_id, employee_id, merchant_id, category_id, total_amount, status) VALUES\n" + ",\n".join(req_vals) + ";\n\n")
        f.write("INSERT INTO transaction (transaction_id, request_id, card_id, amount, status, approved_at, is_personal) VALUES\n" + ",\n".join(txn_vals) + ";\n\n")
        f.write("INSERT INTO receipt (receipt_id, request_id, image_url, ocr_status, store_name, receipt_total_amount) VALUES\n" + ",\n".join(rcp_vals) + ";\n\n")
        f.write("INSERT INTO fds_log (fds_log_id, transaction_id, employee_id, detection_type, severity, description, amount) VALUES\n" + ",\n".join(fds_vals) + ";\n\n")
        
    print(f"✅ 더미데이터 DB 덤프 파일 생성 완료: {output_path}")

if __name__ == '__main__':
    main()
