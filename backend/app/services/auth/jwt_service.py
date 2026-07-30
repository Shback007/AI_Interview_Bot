from datetime import datetime
from datetime import timedelta

from typing import Optional

from app.core.config import (
    SECRET_KEY,
    ALGORITHM,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

from jose import JWTError
from jose import jwt

class JWTService:

    def create_access_token(
        self,
        data: dict
    ) -> str:
        
        payload = data.copy()

        expire = datetime.utcnow() + timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        )

        payload.update(
            {
                "exp": expire
            }
        )

        return jwt.encode(
            payload,
            SECRET_KEY,
            algorithm=ALGORITHM
        )

    def decode_access_token(
        self,
        token: str
    ) -> Optional[dict]:
        
        try:

            payload = jwt.decode(
                token,
                SECRET_KEY,
                algorithms=[ALGORITHM]
            )

            return payload
        
        except JWTError:

            return None

jwt_service = JWTService()