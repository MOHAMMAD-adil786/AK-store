import os
# pyrefly: ignore [missing-import]
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
# Enable CORS for ALL routes
CORS(app)

MONGO_URI = os.environ.get("MONGO_URI")
_client = None

def get_db():
    global _client
    try:
        if _client is None:
            _client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=10000)
            _client.admin.command('ping')
        return _client['perfume_db']
    except Exception as e:
        print(f"DB Error: {e}")
        return None

def parse_json(data):
    if isinstance(data, list): return [parse_json(item) for item in data]
    if isinstance(data, dict): return {k: (str(v) if isinstance(v, ObjectId) else parse_json(v)) for k, v in data.items()}
    return data

# --- PRODUCTS ---
@app.route('/api/products', methods=['GET', 'POST'])
def products_route():
    db = get_db()
    if db is None: return jsonify({"error": "Offline"}), 503
    if request.method == 'POST':
        db.products.insert_one(request.json)
        return jsonify({"message": "Success"}), 201
    return jsonify(parse_json(list(db.products.find())))

@app.route('/api/products/<id>', methods=['DELETE', 'PUT'])
def product_id_route(id):
    db = get_db()
    if db is None: return jsonify({"error": "Offline"}), 503
    
    try:
        if request.method == 'DELETE':
            db.products.delete_one({"_id": ObjectId(id)})
            return jsonify({"message": "Success"}), 200
            
        if request.method == 'PUT':
            data = request.json
            if "_id" in data: del data["_id"]
            res = db.products.update_one({"_id": ObjectId(id)}, {"$set": data})
            print(f"Update result for {id}: {res.modified_count} docs modified")
            return jsonify({"message": "Success", "modified": res.modified_count}), 200
    except Exception as e:
        print(f"Error in product_id_route: {e}")
        return jsonify({"error": str(e)}), 400

# --- ORDERS ---
@app.route('/api/orders', methods=['GET', 'POST'])
def orders_route():
    db = get_db()
    if db is None: return jsonify({"error": "Offline"}), 503
    if request.method == 'POST':
        db.orders.insert_one(request.json)
        return jsonify({"message": "Success"}), 201
    
    email = request.args.get('email')
    if email:
        return jsonify(parse_json(list(db.orders.find({"shipping.email": email}))))
    return jsonify(parse_json(list(db.orders.find())))

# --- STATS ---
@app.route('/api/stats', methods=['GET'])
def stats_route():
    db = get_db()
    if db is None: return jsonify({"error": "Offline"}), 503
    return jsonify({
        "total_products": db.products.count_documents({}),
        "total_orders": db.orders.count_documents({})
    })

# --- AUTH ---
@app.route('/api/auth/login', methods=['POST'])
def auth_route():
    db = get_db()
    if db is None: return jsonify({"error": "Offline"}), 503
    email = request.json.get("email")
    user = db.users.find_one({"email": email})
    if not user:
        user = {"email": email, "name": email.split('@')[0].upper()}
        db.users.insert_one(user)
    return jsonify({"message": "OK", "user": parse_json(user)})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=False)
