from functools import lru_cache
from pydantic_settings import SettingsConfigDict, BaseSettings
from pydantic import SecretStr

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )
    
    db_url: str
    secret_key: SecretStr
    algorithm: str
    access_token_expire_minutes: int
    
@lru_cache
def get_settings() -> Settings:
    return Settings()

settings = get_settings()