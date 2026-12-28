from pydantic import BaseModel, SecretStr, ConfigDict

class Login(BaseModel):
    username: str
    password: SecretStr
    
    model_config = ConfigDict(
        str_strip_whitespace=True
    )
    
class Token(BaseModel):
    access_token: str
    token_type: str = "Bearer"
    
    model_config = ConfigDict(
        from_attributes=True
    )