# 📘 Node.js Users & Cards API

### Overview
This project is a full **Node.js + Express + MongoDB** REST API that manages **users and business cards** with authentication, roles, and validations.  
It supports registration, login with JWT tokens, role-based access (regular, business, admin), and CRUD operations on business cards.

Built as part of the **Node.js Server Development module**, this project demonstrates:
- REST API architecture
- MongoDB data modeling with Mongoose
- Authentication & Authorization with JWT
- Input validation with Joi
- Secure and modular Express configuration

---

## ⚙️ Installation & Setup

### 1️⃣ Clone or unzip the project
Extract the provided project zip file to your preferred folder.

### 2️⃣ Install dependencies
```bash
npm install
3️⃣ Create your .env file

Create a new file named .env in the root folder (same place as package.json) and copy the variables from .env.example.

✅ Test your MongoDB connection

node src/diagnose.js


If you see ✅ Connected successfully!, your setup is correct.

🧾 Seed the Database

Before using the API, seed it with default data:

node src/seed.js


This creates 3 users and 3 cards:

Role	Email	        Password	Permissions
Regular	user@mail.com
	                    123456	Basic access
Business	biz@mail.com
	                    123456	Can create cards
Admin	admin@mail.com
	                    123456	Full access (users & cards)
🚀 Run the Server
npm start


or for auto-reload during development:

npm run dev


Then open your browser or Postman at:

http://localhost:4000


Health check:

GET http://localhost:4000/health


Expected output:

{ "ok": true }

🧠 Project Structure
src/
├── app.js                # Express setup
├── server.js             # Entry point
├── config/               # CORS + logger
├── controllers/          # Logic for users/cards
├── middleware/           # Auth + Joi validation
├── models/               # Mongoose schemas
├── routes/               # Routes
├── utils/                # JWT helpers
├── validations/          # Joi schemas
├── seed.js               # Database seeder
├── unlock-admin.js       # Unlocks admin account
└── diagnose.js           # MongoDB connection tester

🧰 Technologies Used
Tech	Purpose
Node.js	Server runtime
Express.js	Routing & middleware
MongoDB + Mongoose	Database
dotenv	Env variable management
Joi	Schema validation
jsonwebtoken (JWT)	Auth
bcryptjs	Password hashing
Helmet	Security
CORS	Cross-Origin Access
Morgan	Logging
🧪 Using the API with Postman
1️⃣ Import the Postman collection

Click Import → Upload Files

Import NodeProject.postman_collection.json and NodeProjectEnvironment.postman_environment.json

Choose environment Node Local Env

2️⃣ Login to get a token
POST http://localhost:4000/api/users/login


Body:

{
  "email": "admin@mail.com",
  "password": "123456"
}


Response:

{
  "success": true,
  "user": {...},
  "token": "<JWT_TOKEN>"
}

3️⃣ Use token for protected routes

Every protected route needs this header:

Authorization: Bearer {{token}}


Example (create a card):

POST http://localhost:4000/api/cards
Headers:
  Authorization: Bearer {{token}}
  Content-Type: application/json
Body:
{
  "title": "My Card",
  "description": "Sample",
  "bizNumber": 100010
}

🔒 Unlock Admin Account

If the admin user gets locked (too many failed logins):

node src/unlock-admin.js


Output:

Unlocked user: admin@mail.com loginAttempts: 0 lockUntil: null