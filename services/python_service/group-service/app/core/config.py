from pathlib import Path
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=ENV_FILE,
        env_file_encoding="utf-8",
        extra="ignore"
    )

    db_host: str
    db_port: int = 5432
    db_name: str
    db_user: str
    db_password: str

    jwt_secret: str
    notification_service_url: str = Field(
    default="http://notification-service:8083",
    validation_alias="NOTIFICATION_SERVICE_URL"
    )

    internal_api_key: str = Field(
        default="",
        validation_alias="CIRCLEUP_INTERNAL_API_KEY"
    )

settings = Settings()
