from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base, Location, GameType, Session as DatabaseSession
from fastapi.middleware.cors import CORSMiddleware
import schemas

app = FastAPI()



app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # Vite's default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

@app.get("/locations", response_model=list[schemas.Location])
def get_locations(db: Session = Depends(get_db)):
    return db.query(Location).all()


@app.get("/games-types", response_model=list[schemas.GameType])
def get_game_types(db: Session = Depends(get_db)):
    return db.query(GameType).all()



@app.post("/sessions", response_model=schemas.Session)
def create_session(session: schemas.SessionCreate, db: Session = Depends(get_db)):
    new_session = DatabaseSession(**session.model_dump())

    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    return new_session

@app.put("/sessions/{session_id}", response_model=schemas.Session)
def update_session(session_id: int, session_update: schemas.SessionUpdate, db: Session = Depends(get_db)):
    db_session = db.query(DatabaseSession).filter(DatabaseSession.session_id == session_id).first()

    if not db_session:
        raise HTTPException(status_code=404, detail="Session not found")


    db_session.buy_in = session_update.buy_in
    db_session.cash_out = session_update.cash_out

    db.commit()
    db.refresh(db_session)

    return db_session


@app.delete("/sessions/{session_id}")
def delete_session(session_id: int, db: Session = Depends(get_db)):
    db_session = db.query(DatabaseSession).filter(DatabaseSession.session_id == session_id).first()

    if not db_session:
        raise HTTPException(status_code=404, detail="Session not found")

    db.delete(db_session)
    db.commit()

    return {"message": "Session deleted"}