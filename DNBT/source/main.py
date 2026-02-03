from flask import Flask, render_template, request, redirect, url_for, flash , session
import re

app = Flask(__name__)
app.secret_key = "secret123"
 


users = {}


# ---------------- LOGIN PAGE ----------------

@app.route("/")
def login():
    return render_template("LogInDNBT.html")


# ---------------- REGISTER PAGE ----------------

@app.route("/register")
def register():
    return render_template("RegisterDNBT.html")


# ---------------- REGISTER LOGIC ----------------

@app.route("/register_user", methods=["POST"])
def register_user():
    email = request.form["email"]
    password = request.form["password"]
    confirm_password = request.form["confirm_password"]
    nickname = request.form["nickname"]

    if email == "" or password == "":
        flash("Please fill all fields")
        return redirect(url_for("register"))

    if len(password) < 8:
        flash("Password must be at least 8 characters long")
        return redirect(url_for("register"))

    if not any(char.isupper() for char in password):
        flash("Password must contain at least one uppercase letter")
        return redirect(url_for("register"))

    if email in users:
        flash("User already exists")
        return redirect(url_for("register"))
    
# ---------------- CONFIRM PASSWORD ----------------

    if password != confirm_password:
        flash("Passwords do not match")
        return redirect(url_for("register"))

    users[email] = {
        "password": password,
        "nickname": nickname
    }

# ---------------- REGISTRATION SUCCESSFUL ----------------

    flash("Registration successful! Please login.", "success")
    return redirect(url_for("login"))

@app.context_processor
def inject_user():
    return dict(user=session.get("user"))


# ---------------- LOGIN LOGIC ----------------

@app.route("/login_user", methods=["POST"])
def login_user():
    email = request.form["email"]
    password = request.form["password"]

    if email in users and users[email]["password"] == password:
        session["user"] = users[email]["nickname"]
        return redirect(url_for("menu"))
    else:
        flash("Wrong email or password")
        return redirect(url_for("login"))



@app.route("/menu")
def menu():
    return render_template("menu.html")

@app.route("/notes")
def notes():
    return render_template("Notes.html")

@app.route("/todolist")
def todolist():
    return render_template("todolist.html")

@app.route("/timer")
def timer():
    return render_template("timer.html")

@app.route("/moodtracker")
def moodtracker():
    return render_template("moodtracker.html")

@app.route("/fortune")
def fortune():
    return render_template("fortune.html")


if __name__ == "__main__":
    app.run(debug=True)
