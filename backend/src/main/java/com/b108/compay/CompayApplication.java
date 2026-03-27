package com.b108.compay;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class CompayApplication {

	public static void main(String[] args) {
		// Load .env file (tries multiple locations)
		Dotenv dotenv = Dotenv.configure()
				.ignoreIfMissing()
				.load();

		// Set variables to system properties so Spring can use them
		dotenv.entries().forEach(entry -> {
			if (System.getProperty(entry.getKey()) == null) {
				System.setProperty(entry.getKey(), entry.getValue());
			}
		});

		SpringApplication.run(CompayApplication.class, args);
	}

}
