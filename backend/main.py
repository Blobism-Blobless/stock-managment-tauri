from fastapi import FastAPI, HTTPException, UploadFile, File
import shutil, uuid, os
from  sqlmodel import SQLModel, create_engine, Field, Session, select
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

#Database schema
class Item(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    price: float = 0.00
    quantity: int = 0
    description: Optional[str] = None
    image_url: Optional[str] = None


#Create SQLite
engine = create_engine('sqlite:///Stock.db')
SQLModel.metadata.create_all(engine)


app = FastAPI()

#allow all endpoints
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/Images", StaticFiles(directory="stockImages"), name="images")

#Upload new image to stockimages file
@app.post("/upload")
def upload_image(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Not allowed, file must be an image")

    extension = os.path.splitext(file.filename)[1]
    filename = uuid.uuid4().hex + extension #turn name into long string to ensure names are unique

    with open("stockImages/" + filename, "wb") as savedImage:
        shutil.copyfileobj(file.file, savedImage)

    return {"image_url": "/Images/" + filename}

#gets all item
@app.get("/items")
def list_items():
    with Session(engine) as session:
        return session.exec(select(Item)).all()

#Get single item
@app.get("/item/{item_id}")
def get_item(item_id: int):
    with Session(engine) as session:
        item = session.get(Item, item_id)
        if not item:
            raise HTTPException(status_code=404, detail="Item not found")
        else:
            return item

#Delete item
@app.delete("/item/{item_id}")
def delete_item(item_id: int):
    with Session(engine) as session:
        item = session.get(Item, item_id)
        if not item:
            raise HTTPException(status_code=404, detail="Item not found")
        else:
            session.delete(item)
            session.commit()
            return {"message": "Item deleted"}

#Update item
@app.put("/item/{item_id}")
def update_item(item_id: int, item: Item):
    with Session(engine) as session:
        old_item = session.get(Item, item_id)
        if not old_item:
                raise HTTPException(status_code=404, detail="Item not found")
        else:
            old_item.name = item.name
            old_item.price = item.price
            old_item.quantity = item.quantity
            old_item.description = item.description
            old_item.image_url = item.image_url

            session.commit()
            session.refresh(old_item)
            return old_item

#Create item
@app.post("/item")
def create_item(item: Item):
    with Session(engine) as session:
        session.add(item)
        session.commit()
        session.refresh(item)
        return item