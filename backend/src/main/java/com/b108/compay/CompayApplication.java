package com.b108.compay;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.jdbc.DataSourceTransactionManagerAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;
import org.springframework.boot.autoconfigure.data.redis.RedisAutoConfiguration;
import org.springframework.boot.autoconfigure.data.redis.RedisRepositoriesAutoConfiguration;

//  exclude 임시용 (도커 인프라 연결 전까지 에러 없이 웹 서버를 띄우기 위해)
//  Redis만 exclude (DB는 연결됨)
@SpringBootApplication(exclude = {
		// DataSourceAutoConfiguration.class,
		// DataSourceTransactionManagerAutoConfiguration.class,
		// HibernateJpaAutoConfiguration.class,
		RedisAutoConfiguration.class,
		RedisRepositoriesAutoConfiguration.class
})
public class CompayApplication {

	public static void main(String[] args) {
		SpringApplication.run(CompayApplication.class, args);
	}

}
