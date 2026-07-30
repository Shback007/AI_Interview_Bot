from fastapi import Depends
from fastapi import HTTPException
from fastapi.security import HTTPBearer
from fastapi.security import HTTPAuthorizationCredentials

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.user import User

from app.services.auth.jwt_service import jwt_service
from app.core.config import JWT_SUBJECT


security = HTTPBearer()

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)        
) -> User:
    
    payload = jwt_service.decode_access_token(
        credentials.credentials
    )

    if payload is None:

        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token."
        )
    
    user_id = payload.get(JWT_SUBJECT)

    if user_id is None:

        raise HTTPException(
            status_code=401,
            detail="Invalid token."
        )
    
    user = (
        db.query(User)
        .filter(User.id == int(user_id))
        .first()
    )

    if user is None:

        raise HTTPException(
            status_code=401,
            detail="User not found"
        )
    
    return user