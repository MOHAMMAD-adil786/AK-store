from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()
uri = os.getenv("MONGO_URI")

try:
    client = MongoClient(uri)
    db = client['perfume_db']
    
    # Clean and Seed
    print("Deleting old products...")
    db.products.delete_many({})
    
    seed_data = [
        { "name": "Tailored Polo Shirt", "category": "Men", "price": "2,100", "image": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800", "isNew": True },
        { "name": "Oxford Button Down", "category": "Men", "price": "2,500", "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800", "isNew": False },
        { "name": "Linen Blend Dress", "category": "Woman", "price": "4,800", "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800", "isNew": True },
        { "name": "Signature Linen Shirt", "category": "Men", "price": "3,200", "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&q=80&w=800", "isNew": False }
    ]
    
    print("Inserting new products...")
    db.products.insert_many(seed_data)
    print(f"SUCCESS: {db.products.count_documents({})} products are now in the database!")

except Exception as e:
    print(f"ERROR: {e}")
