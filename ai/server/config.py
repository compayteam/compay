from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Kafka Configuration
    KAFKA_BROKER_URL: str = "localhost:9092"
    KAFKA_CONSUME_TOPIC: str = "payment.completed"
    
    # Redis Configuration
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # Backend Callback URL
    BACKEND_CALLBACK_URL: str = "http://localhost:8080/api/fraud/callback"
    
    class Config:
        env_file = ".env"


settings = Settings()
