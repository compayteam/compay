import os
import csv
import random

def main():
    # 파일 생성 위치: 스크립트 실행 위치 기준
    output_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'new_company_employees.csv')
    
    # B2B SaaS에서 회사 어드민이 사원을 일괄 등록할 때 보통 입력받는 필수/선택 컬럼들
    headers = [
        'email',       # 필수: 사원 이메일 (로그인 ID 겸용이거나 초대장 발송용)
        'name',        # 필수: 사원 이름
        'department',  # 필수: 소속 부서명
        'position',    # 선택: 직위/직급
        'phone',       # 선택: 연락처
    ]
    
    # 신규 회사 시나리오 데이터 풀
    departments = ['R&D센터', '국내영업본부', '해외사업부', '경영지원실', '마케팅팀', '디자인팀']
    positions = ['사원', '대리', '과장', '차장', '부장']
    
    last_names = ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오', '서', '신', '권']
    
    # First name에 '테스트'라는 것을 명시 (예: 테스트민준, 테스트서연 등)
    first_names = ['테스트민준', '테스트서준', '테스트도윤', '테스트예준', '테스트시우', '테스트하준', 
                   '테스트지호', '테스트지훈', '테스트서연', '테스트서윤', '테스트지우', '테스트서현', 
                   '테스트하은', '테스트민서', '테스트윤아']
    
    with open(output_path, mode='w', encoding='utf-8-sig', newline='') as f:
        # utf-8-sig: 엑셀에서 한글 제대도 열리게 BOM 포함
        writer = csv.writer(f)
        writer.writerow(headers)
        
        # 사원 500명 생성
        for i in range(1, 501):
            name = random.choice(last_names) + random.choice(first_names)
            email = f"emp{i:03d}@newcompany.com"
            dept = random.choice(departments)
            
            # 80%는 사원~대리급, 20%는 과장 이상 직급 배분
            if random.random() < 0.8:
                pos = random.choice(['사원', '대리'])
            else:
                pos = random.choice(['과장', '차장', '부장'])
                
            # 전화번호 뒤 4자리는 난수
            phone = f"010-{random.randint(1000, 9999)}-{random.randint(1000, 9999)}"
            
            writer.writerow([email, name, dept, pos, phone])

    print(f"✅ 신규 회사 사원 일괄 등록용 테스트 CSV 파일 생성 완료: {output_path}")

if __name__ == '__main__':
    main()
