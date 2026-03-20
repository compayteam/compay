### RULE_01. 단건 고액 결제

조건: amount >= 1,000,000

설명: 1회 결제 금액이 고정 임계치 이상인 경우

결과: REQUIRES_ADDITIONAL_AUTH

### RULE_02. 심야 시간 결제

조건: approvedAt 기준 00:00 ~ 05:00

설명: 일반 업무성 법인카드 사용 패턴에서 벗어나는 시간대 결제

결과: REQUIRES_ADDITIONAL_AUTH

### RULE_03. 짧은 시간 내 연속 결제

조건: 동일 employee/card 기준 1분 내 3건 이상

설명: 짧은 시간에 반복 결제 발생

결과: REQUIRES_ADDITIONAL_AUTH

### RULE_04. 동일 금액 반복 결제

조건: 동일 employee/card 기준 10분 내 동일 amount 3건 이상

설명: 금액 쪼개기 또는 반복 승인 시도 의심

결과: REQUIRES_ADDITIONAL_AUTH

### RULE_05. 차단 업종 결제

조건: mccId in blockedMccList

설명: 사전에 금지된 업종에서 결제 시도

결과: BLOCK

### RULE_06. 비정상 위치 이동

조건: 직전 승인 위치와 현재 위치 거리 > 30km && 시간 차 < 10분

설명: 현실적으로 이동 불가능한 위치에서 연속 결제

결과: REQUIRES_ADDITIONAL_AUTH

### RULE_07. 미등록 단말 결제

조건: terminalId not in allowedTerminalIds

설명: 허용되지 않은 POS 단말에서 결제 시도

결과: REQUIRES_ADDITIONAL_AUTH

### RULE_08. 일 한도 초과 결제

조건: todayApprovedAmount + currentAmount > dailyLimit

설명: 사원/카드/카테고리 기준 일 사용 한도 초과

결과: BLOCK