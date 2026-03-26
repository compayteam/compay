from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    # Kafka Configuration
    KAFKA_BROKER_URL: str = "192.168.0.2:9092"
    KAFKA_CONSUME_TOPIC: str = "payment.completed"
    
    # Redis Configuration
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # GMS Configuration
    gms_api_key: str
    gms_api_url: str
    gms_model: str = "gpt-4o-mini"

    # Backend Callback URL
    BACKEND_CALLBACK_URL: str = "http://localhost:8080/api/fraud/callback"
    
    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


settings = Settings()
