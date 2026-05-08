from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()
uri = os.getenv("MONGO_URI")

print(f"Testing connection to: {uri.split('@')[-1]}") # Hide password
try:
    client = MongoClient(uri, serverSelectionTimeoutMS=5000)
    client.admin.command('ping')
    print("SUCCESS: Connection established!")
except Exception as e:
    print(f"ERROR: {e}")
