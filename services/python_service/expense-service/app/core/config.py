from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field

class Settings(BaseSettings):
    database_url: str
    jwt_secret: str
    group_service_url: str = "http://localhost:8001"
    notification_service_url: str = Field(
        default="http://notification-service:8083",
        validation_alias="NOTIFICATION_SERVICE_URL"
    )

    internal_api_key: str = Field(
        default="",
        validation_alias="CIRCLEUP_INTERNAL_API_KEY"
    )
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


settings = Settings()