"""Authentication routes — Enhancement 1 (JWT auth).

POST /api/auth/register  {username, password} -> 201 {username, created_at}
POST /api/auth/login     {username, password} -> {access_token, token_type}
GET  /api/auth/me        Bearer token -> {username}
"""
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field

from ..core import security
from ..core.storage import audit

router = APIRouter()


class AuthRequest(BaseModel):
    username: str = Field(min_length=3, max_length=64)
    password: str = Field(min_length=8, max_length=256)


class AuthResponse(BaseModel):
    username: str
    created_at: str | None = None


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


@router.post("/register", response_model=AuthResponse,
             status_code=status.HTTP_201_CREATED)
def register(body: AuthRequest):
    try:
        user = security.create_user(body.username, body.password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("register", user["username"])
    return user


@router.post("/login", response_model=TokenResponse)
def login(body: AuthRequest):
    user = security.authenticate_user(body.username, body.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password.",
        )
    audit("login", user["username"])
    return {"access_token": security.create_access_token(user["username"]),
            "token_type": "bearer"}


@router.get("/me", response_model=AuthResponse)
def me(current: dict = Depends(security.get_current_user)):
    return {"username": current["username"]}
