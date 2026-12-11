"""Authenticated account preferences, shared by settings and chat."""
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field, ConfigDict

from database.db import ConfigUser, User


class ProfilePatch(BaseModel):
    username: str = Field(min_length=1, max_length=100)


class PasswordChange(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)


class PreferencesPatch(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    maxHistoryMessages: int | None = Field(default=None, ge=0, le=100)


def preferences(db, account, default_history):
    values = {row.config_key: row.config_value for row in
              db.query(ConfigUser).filter_by(user_id=account.id).all()}
    try:
        history = max(0, min(100, int(values.get("maxHistoryMessages", default_history))))
    except (ValueError, TypeError):
        history = default_history
    return {"maxHistoryMessages": history}


def account_router(session_factory, current_user, passwords, default_history):
    router = APIRouter()

    def account(email, db):
        found = db.query(User).filter_by(email=email).first()
        if not found:
            raise HTTPException(404, "Usuário não encontrado.")
        return found

    @router.patch("/profile")
    def update_profile(patch: ProfilePatch, email=Depends(current_user)):
        name = patch.username.strip()
        if not name:
            raise HTTPException(422, "Informe um nome de exibição.")
        with session_factory() as db:
            user = account(email, db)
            user.username = name
            db.commit()
            return {"email": user.email, "username": user.username, "role": user.role}

    @router.post("/changePassword")
    def change_password(change: PasswordChange, email=Depends(current_user)):
        if len(change.new_password.encode("utf-8")) > 72:
            raise HTTPException(422, "A nova senha deve ter no máximo 72 bytes.")
        with session_factory() as db:
            user = account(email, db)
            if not passwords.verify(change.current_password, user.password):
                raise HTTPException(400, "Senha atual incorreta.")
            user.password = passwords.hash(change.new_password)
            db.commit()
            return {"message": "Senha alterada."}

    @router.get("/getConfig")
    def get_config(email=Depends(current_user)):
        with session_factory() as db:
            return preferences(db, account(email, db), default_history)

    @router.post("/updateConfig")
    def update_config(patch: PreferencesPatch, email=Depends(current_user)):
        changes = patch.model_dump(exclude_unset=True)
        if any(value is None for value in changes.values()):
            raise HTTPException(422, "Informe um valor válido.")
        with session_factory() as db:
            user = account(email, db)
            for key, value in changes.items():
                row = db.query(ConfigUser).filter_by(user_id=user.id, config_key=key).first()
                if row is None:
                    row = ConfigUser(user_id=user.id, config_key=key)
                    db.add(row)
                row.config_value = str(value).lower()
            db.commit()
            return preferences(db, user, default_history)

    return router
