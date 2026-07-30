from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.user import User

from app.schemas.auth_schema import (
    RegisterRequest,
    LoginRequest,
    UserResponse,
    TokenResponse
)

from app.core.config import JWT_SUBJECT

from app.services.auth.password_service import password_service
from app.services.auth.jwt_service import jwt_service


class AuthService:

    def _get_user_by_email(
        self,
        email: str,
        db: Session
    ) -> User | None:
        
        return(
            db.query(User)
            .filter(
                User.email == email
            )
            .first()
        )
    
    def _create_user(
        self,
        request: RegisterRequest,
        db: Session
    ) -> User:
        
        hashed_password = password_service.hash_password(request.password)

        user = User(
            full_name=request.full_name,
            email=request.email,
            hashed_password=hashed_password
        )

        db.add(user)

        db.commit()

        db.refresh(user)

        return user
    
    def _authenticate_user(
        self,
        email: str,
        password: str,
        db: Session
    ) -> User:
        
        user = self._get_user_by_email(email,db)

        if not user :

            raise HTTPException(
                status_code=401,
                detail="Invalid email or password"
            )
        
        if not password_service.verify_password(
            password,
            user.hashed_password
        ):
            
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password."
            )

        return user

    def register(
        self,
        request: RegisterRequest,
        db: Session
    ) -> UserResponse:

        existing_user = self._get_user_by_email(request.email,db)

        if existing_user:

            raise HTTPException(
                status_code=400,
                detail="Email already registerd"
            )
        
        return self._create_user(request,db)
    

    def login(
        self,
        request: LoginRequest,
        db: Session
    ) -> TokenResponse:
        
        user = self._authenticate_user(
            request.email,
            request.password,
            db
        )

        access_token = jwt_service.create_access_token(
            {
                JWT_SUBJECT: str(user.id)
            }
        )

        return TokenResponse(access_token=access_token)


auth_service = AuthService()