from pydantic import BaseModel
from datetime import date
from decimal import Decimal

class LocationBase(BaseModel):
    
    name: str
    is_online: bool

    

class Location(LocationBase):
    location_id: int

    class Config:
        from_attributes = True


class GameTypeBase(BaseModel):
    name: str
    blinds: str


class GameType(GameTypeBase):
    game_id: int

    class Config:
        from_attributes = True


class SessionCreate(BaseModel):
    location_id: int
    game_id: int
    date: date
    buy_in: Decimal
    cash_out: Decimal

class SessionUpdate(BaseModel):
    buy_in: Decimal
    cash_out: Decimal


class Session(SessionCreate):
    session_id: int

    class Config:
        from_attributes = True