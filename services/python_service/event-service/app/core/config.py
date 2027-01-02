
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field

class Settings(BaseSettings):
    DATABASE_URL: str
    JWT_SECRET: str
    NOTIFICATION_SERVICE_URL: str = Field(
        default="http://notification-service:8083",
        validation_alias="NOTIFICATION_SERVICE_URL"
    )

    CIRCLEUP_INTERNAL_API_KEY: str = Field(
        default="",
        validation_alias="CIRCLEUP_INTERNAL_API_KEY"
    )
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8"
    )


settings = Settings()
