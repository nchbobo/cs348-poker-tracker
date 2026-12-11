import os
from dotenv import load_dotenv

from sqlalchemy import create_engine, Column, Integer, String, Boolean, ForeignKey, Date, Numeric
from sqlalchemy.orm import sessionmaker, declarative_base, relationship

load_dotenv()

SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    isolation_level="READ COMMITTED"
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


Base = declarative_base()


class Location(Base):
    __tablename__ = "Locations"
    location_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    is_online = Column(Boolean, nullable=False)


class GameType(Base):
    __tablename__ = "Game_Types"
    game_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    blinds = Column(String(255), nullable=False)

class Session(Base):
    __tablename__ = "Sessions"
    session_id = Column(Integer, primary_key=True, index=True)
    location_id = Column(Integer, ForeignKey("Locations.location_id"), nullable=False)
    game_id = Column(Integer, ForeignKey("Game_Types.game_id"), nullable=False)
    date = Column(Date, nullable=False)
    
    buy_in = Column(Numeric(10, 2), nullable=False)
    cash_out = Column(Numeric(10, 2), nullable=False)

    location = relationship("Location")
    game_type = relationship("GameType")


