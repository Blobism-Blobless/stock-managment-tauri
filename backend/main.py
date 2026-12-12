from fastapi import FastAPI
from sqlmodel import SQLModel, create_engine, Field, Session, select
from typing import Optional

class Item(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    price: float = 0.00
    quantity: int = 0
    description: Optional[str] = None
    image_url: Optional[str] = None



engine = create_engine('sqlite:///Stock.db')
SQLModel.metadata.create_all(engine)


app = FastAPI()


@app.get("/")

def home():
    return {"Hello": "World"}


@app.get("/items")
def list_items():
    with Session(engine) as session:
        return session.exec(select(Item)).all()

@app.post("/items")
def create_item(item: Item):
    with Session(engine) as session:
        session.add(item)
        session.commit()
        session.refresh(item)
        return item