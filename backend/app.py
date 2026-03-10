from flask import Flask, request, jsonify, session
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_session import Session
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash, check_password_hash
import os

app = Flask(__name__)

# -------------------------------
# CONFIG
# -------------------------------
app.secret_key = "secret123"

app.config["SQLALCHEMY_DATABASE_URI"] = "mysql+pymysql://w2wuser:w2wpassword@localhost/waste2wealth"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

# SESSION CONFIG
app.config["SESSION_TYPE"] = "filesystem"
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_USE_SIGNER"] = True
app.config["SESSION_FILE_DIR"] = os.path.join(os.getcwd(), "flask_session")
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = False
app.config["SESSION_COOKIE_HTTPONLY"] = True

Session(app)

# CORS
CORS(app, supports_credentials=True, origins=["http://localhost:3000"])

db = SQLAlchemy(app)

# -------------------------------
# MODELS
# -------------------------------
class User(db.Model):
    __tablename__ = "users"
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False)
    business_name = db.Column(db.String(200))


class Idea(db.Model):
    __tablename__ = "idea"
    id = db.Column(db.Integer, primary_key=True)
    waste_type = db.Column(db.String(50))
    title = db.Column(db.String(200))
    description = db.Column(db.Text)
    user_id = db.Column(db.Integer)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)


class Product(db.Model):
    __tablename__ = "products"
    id = db.Column(db.Integer, primary_key=True)
    product_name = db.Column(db.String(100), nullable=False)
    idea_id = db.Column(db.Integer, db.ForeignKey("idea.id"))
    price = db.Column(db.Float, nullable=False)


class Order(db.Model):
    __tablename__ = "orders"
    id = db.Column(db.Integer, primary_key=True)
    dealer_id = db.Column(db.Integer, nullable=False)
    status = db.Column(db.String(50), default="Pending")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    delivery_date = db.Column(db.DateTime, nullable=True)

    items = db.relationship(
        "OrderItem",
        backref="order",
        cascade="all, delete"
    )

class OrderItem(db.Model):
    __tablename__ = "order_items"
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey("orders.id"))
    product_name = db.Column(db.String(200))
    price = db.Column(db.Float)
    quantity = db.Column(db.Integer)

# -------------------------------
# TEST
# -------------------------------
@app.route("/")
def home():
    return jsonify({"message": "Flask API running"}), 200

# -------------------------------
# AUTH
# -------------------------------
@app.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()
        print("REGISTER DATA:", data)

        username = data.get("username")
        email = data.get("email")
        password = data.get("password")
        role = data.get("role")
        business_name = data.get("business_name")

        if not username or not email or not password or not role:
            return jsonify({"message": "Missing required fields"}), 400

        if User.query.filter_by(username=username).first():
            return jsonify({"message": "Username already exists"}), 400

        if User.query.filter_by(email=email).first():
            return jsonify({"message": "Email already exists"}), 400

        user = User(
            username=username,
            email=email,
            password=generate_password_hash(password),
            role=role,
            business_name=business_name
        )

        db.session.add(user)
        db.session.commit()

        return jsonify({"message": "Registered successfully"}), 201

    except Exception as e:
        print("REGISTER ERROR:", e)
        return jsonify({"message": "Server error"}), 500


@app.route("/login", methods=["POST", "OPTIONS"])
def login():
    if request.method == "OPTIONS":
        return jsonify({"message": "OK"}), 200

    data = request.json
    user = User.query.filter_by(username=data["username"]).first()

    if user and check_password_hash(user.password, data["password"]):
        session.clear()
        session["user_id"] = user.id
        session["username"] = user.username   # ✅ REQUIRED
        session["role"] = user.role
        session.modified = True

        return jsonify({
            "message": "Login successful",
            "user_id": user.id,
            "username": user.username,
            "role": user.role
        }), 200

    return jsonify({"message": "Invalid credentials"}), 400

@app.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out"}), 200


@app.route("/get-user")
def get_user():
    if "user_id" not in session:
        return jsonify({"authenticated": False}), 401

    return jsonify({
        "authenticated": True,
        "user_id": session["user_id"],
        "username": session["username"],
        "role": session["role"]
    }), 200

# -------------------------------
# IDEAS
# -------------------------------
@app.route("/add-idea", methods=["POST"])
def add_idea():
    if "user_id" not in session:
        return jsonify({"message": "Unauthorized"}), 401

    data = request.json
    idea = Idea(
        waste_type=data["waste_type"],
        title=data["title"],
        description=data["description"],
        user_id=session["user_id"]
    )
    db.session.add(idea)
    db.session.commit()
    return jsonify({"message": "Idea added"}), 201


@app.route("/get-ideas")
def get_ideas():
    ideas = Idea.query.order_by(Idea.created_at.desc()).all()
    return jsonify([
        {
            "id": i.id,
            "waste_type": i.waste_type,
            "title": i.title,
            "description": i.description,
            "user_id": i.user_id   # ✅ needed for ownership
        } for i in ideas
    ]), 200


@app.route("/edit-idea/<int:idea_id>", methods=["PUT"])
def edit_idea(idea_id):
    if "user_id" not in session:
        return jsonify({"message": "Unauthorized"}), 401

    idea = Idea.query.get_or_404(idea_id)

    # ✅ OWNER CHECK
    if idea.user_id != session["user_id"]:
        return jsonify({"message": "Forbidden"}), 403

    data = request.json

    idea.waste_type = data.get("waste_type", idea.waste_type)
    idea.title = data.get("title", idea.title)
    idea.description = data.get("description", idea.description)

    db.session.commit()

    return jsonify({"message": "Idea updated"}), 200

@app.route("/delete-idea/<int:idea_id>", methods=["DELETE"])
def delete_idea(idea_id):
    if "user_id" not in session:
        return jsonify({"message": "Unauthorized"}), 401

    idea = Idea.query.get_or_404(idea_id)

    if idea.user_id != session["user_id"]:
        return jsonify({"message": "Forbidden"}), 403

    # ✅ DELETE PRODUCTS FIRST (SIMPLE FIX)
    Product.query.filter_by(idea_id=idea_id).delete()

    db.session.delete(idea)
    db.session.commit()

    return jsonify({"message": "Idea deleted"}), 200

# -------------------------------
# DEALER
# -------------------------------
@app.route("/dealer/products")
def dealer_products():
    if "user_id" not in session or session["role"] != "dealer":
        return jsonify({"message": "Unauthorized"}), 403

    products = Product.query.all()
    return jsonify([
        {
            "id": p.id,
            "product_name": p.product_name,
            "price": p.price
        } for p in products
    ]), 200

@app.route("/dealer/place-order", methods=["POST"])
def place_order():
    if "user_id" not in session or session["role"] != "dealer":
        return jsonify({"message": "Unauthorized"}), 403

    data = request.get_json()
    items = data.get("items", [])

    if not items:
        return jsonify({"message": "No items"}), 400

    # ✅ CREATE ORDER
    order = Order(dealer_id=session["user_id"])
    db.session.add(order)
    db.session.commit()

    # ✅ CREATE ORDER ITEMS
    for item in items:
        order_item = OrderItem(
            order_id=order.id,
            product_name=item["product_name"],   # 🔥 FIX
            price=item["price"],                 # 🔥 FIX
            quantity=item["quantity"]
        )
        db.session.add(order_item)

    db.session.commit()

    return jsonify({"message": "Order placed"}), 200


@app.route("/dealer/orders")
def dealer_orders():
    if "user_id" not in session or session["role"] != "dealer":
        return jsonify({"message": "Unauthorized"}), 403

    orders = Order.query.filter_by(dealer_id=session["user_id"]) \
                        .order_by(Order.created_at.desc()).all()

    result = []

    for o in orders:
        items = OrderItem.query.filter_by(order_id=o.id).all()
        formatted_items = []
        total = 0

        for i in items:
            item_total = i.price * i.quantity
            total += item_total

            formatted_items.append({
                "product_name": i.product_name,
                "price": i.price,
                "quantity": i.quantity,
                "total": item_total,
                "delivery_date": o.delivery_date.strftime("%Y-%m-%d") if o.delivery_date else None
            })

        result.append({
            "order_id": o.id,
            "status": o.status,
            "items": formatted_items,
            "order_total": total
        })

    return jsonify(result), 200

@app.route("/dealer/cancel-order/<int:order_id>", methods=["PUT"])
def cancel_order(order_id):
    if "user_id" not in session or session.get("role") != "dealer":
        return jsonify({"error": "Unauthorized"}), 401

    order = Order.query.filter_by(
        id=order_id,
        dealer_id=session["user_id"]
    ).first()

    if not order:
        return jsonify({"error": "Order not found"}), 404

    if order.status.lower() != "pending":
        return jsonify({"error": "Only pending orders can be cancelled"}), 400

    order.status = "Cancelled"
    db.session.commit()

    return jsonify({"message": "Order cancelled successfully"}), 200


@app.route("/admin/confirm-order/<int:order_id>", methods=["PUT"])
def confirm_order(order_id):
    if "user_id" not in session or session.get("role") != "admin":
        return jsonify({"message": "Unauthorized"}), 403

    order = Order.query.get(order_id)
    if not order:
        return jsonify({"message": "Order not found"}), 404

    order.status = "Confirmed"
    order.delivery_date = datetime.utcnow() + timedelta(days=5)

    db.session.commit()

    return jsonify({
        "message": "Order confirmed",
        "delivery_date": order.delivery_date.strftime("%Y-%m-%d")
    }), 200

# -------------------------------
# ADMIN
# -------------------------------
@app.route("/admin/ideas")
def admin_ideas():
    if session.get("role") != "admin":
        return {"message": "Unauthorized"}, 403

    ideas = Idea.query.all()
    return jsonify([
        {
            "id": i.id,
            "title": i.title,
            "description": i.description
        } for i in ideas
    ])


@app.route("/admin/idea-to-product/<int:idea_id>", methods=["POST"])
def idea_to_product(idea_id):
    if "user_id" not in session or session["role"] != "admin":
        return jsonify({"message": "Unauthorized"}), 403

    idea = Idea.query.get_or_404(idea_id)
    data = request.json

    product = Product(
        idea_id=idea.id,
        product_name=data["product_name"],  # ✅ FIXED
        price=data["price"]
    )

    db.session.add(product)
    db.session.commit()

    return jsonify({"message": "Idea converted to product"}), 201

@app.route("/admin/add-product", methods=["POST"])
def add_product():
    if "user_id" not in session or session["role"] != "admin":
        return jsonify({"message": "Unauthorized"}), 403

    data = request.json
    product = Product(
        product_name=data["product_name"],
        idea_id=data["idea_id"],
        price=data["price"]
    )
    db.session.add(product)
    db.session.commit()
    return jsonify({"message": "Product added"}), 201


@app.route("/admin/update-product-price/<int:product_id>", methods=["PUT"])
def update_product_price(product_id):
    if "user_id" not in session or session["role"] != "admin":
        return jsonify({"message": "Unauthorized"}), 403

    product = db.session.get(Product, product_id)
    if not product:
        return jsonify({"message": "Not found"}), 404

    product.price = request.json["price"]
    db.session.commit()
    return jsonify({"message": "Price updated"}), 200

@app.route("/admin/delete-idea/<int:idea_id>", methods=["DELETE"])
def admin_delete_idea(idea_id):
    if "user_id" not in session or session.get("role") != "admin":
        return jsonify({"message": "Unauthorized"}), 403

    idea = Idea.query.get_or_404(idea_id)

    # admin can delete everything
    Product.query.filter_by(idea_id=idea_id).delete()

    db.session.delete(idea)
    db.session.commit()

    return jsonify({"message": "Admin deleted idea"}), 200

@app.route("/admin/orders")
def admin_orders():
    if "user_id" not in session or session["role"] != "admin":
        return jsonify({"message": "Unauthorized"}), 403

    orders = Order.query.order_by(Order.created_at.desc()).all()
    result = []

    for o in orders:
        dealer = db.session.get(User, o.dealer_id)
        items = OrderItem.query.filter_by(order_id=o.id).all()

        formatted_items = []
        order_total = 0

        for i in items:
            item_total = i.price * i.quantity
            order_total += item_total

            formatted_items.append({
                "product_name": i.product_name,
                "price": i.price,
                "quantity": i.quantity,
                "total": item_total
            })

        result.append({
            "order_id": o.id,
            "dealer": dealer.username if dealer else "Unknown",
            "status": o.status,
            "items": formatted_items,
            "order_total": order_total
        })

    return jsonify(result), 200


@app.route("/admin/update-order-status/<int:order_id>", methods=["PUT"])
def update_order_status(order_id):
    if "user_id" not in session or session["role"] != "admin":
        return jsonify({"message": "Unauthorized"}), 403

    order = Order.query.get(order_id)
    if not order:
        return jsonify({"message": "Order not found"}), 404

    data = request.json
    order.status = data["status"]

    db.session.commit()
    return jsonify({"message": "Order status updated"}), 200


# -------------------------------
# RUN
# -------------------------------
if __name__ == "__main__":
    if not os.path.exists("flask_session"):
        os.makedirs("flask_session")
    app.run(debug=True)
