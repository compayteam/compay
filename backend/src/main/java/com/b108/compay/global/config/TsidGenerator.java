package com.b108.compay.global.config;

import com.github.f4b6a3.tsid.TsidCreator;
import org.hibernate.engine.spi.SharedSessionContractImplementor;
import org.hibernate.generator.BeforeExecutionGenerator;
import org.hibernate.generator.EventType;
import org.hibernate.generator.EventTypeSets;

import java.util.EnumSet;

/**
 * Snowflake(TSID) 기반 BIGINT ID 생성기
 *
 * - Twitter Snowflake 호환 방식: Timestamp(42bit) + NodeId(10bit) + Sequence(12bit)
 * - 생성된 ID는 시간순 정렬 가능 (DB 인덱스 B-Tree 성능 우수)
 * - 분산 환경에서 중복 없음
 * - DB auto increment 불필요 → BIGINT PRIMARY KEY 그대로 사용 가능
 */
public class TsidGenerator implements BeforeExecutionGenerator {

    @Override
    public EnumSet<EventType> getEventTypes() {
        return EventTypeSets.INSERT_ONLY;
    }

    @Override
    public Object generate(SharedSessionContractImplementor session, Object owner,
                           Object currentValue, EventType eventType) {
        return TsidCreator.getTsid256().toLong();
    }
}
