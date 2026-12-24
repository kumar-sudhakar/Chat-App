# Chat App – Real-Time Messaging Application

A full-stack real-time chat application built using the MERN stack and Socket.IO. Users can create accounts, log in, communicate through real-time messaging, see online users, and manage their profiles.

## 🌐 Live Demo

- **Live Website:** [QuickChat](https://chat-app-bice-nine-o2e54n0h8h.vercel.app/)
- **Backend API:** [Chat App Backend](https://chat-app-1h51.onrender.com)
- **Backend Status:** [Check Backend Status](https://chat-app-1h51.onrender.com/api/status)

## 🚀 Features

- **User Authentication** – Secure user registration and login.
- **Real-Time Messaging** – Send and receive messages instantly using Socket.IO.
- **Online Status** – View which users are currently online.
- **User Profiles** – Update profile information and profile pictures.
- **Image Uploads** – Upload and manage profile images using Cloudinary.
- **Chat Interface** – Clean and responsive messaging interface.
- **Message History** – Store and retrieve conversations from MongoDB.
- **Protected Routes** – Secure APIs using JWT authentication.
- **Responsive UI** – Designed for a smooth experience across devices.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Socket.IO Client
- Axios
- React Router DOM
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Token (JWT)
- Bcrypt
- Cloudinary

## 📁 Project Structure

```text
Chat-App/
│
├── client/
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ChatContext.jsx
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── controllers/
│   ├── lib/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── vercel.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kumar-sudhakar/Chat-App.git
cd Chat-App
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run server
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the Application

Visit:

```text
http://localhost:5173
```

## 🔐 Environment Variables

Configure the following environment variables before running the application:

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT authentication |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `CLIENT_URL` | Frontend URL allowed by backend CORS |
| `VITE_BACKEND_URL` | Backend API URL for frontend |

**Important:** Never commit your `.env` files or expose API secrets publicly.

## 💬 How It Works

1. Users register or log in to their accounts.
2. JWT authentication secures user sessions.
3. Socket.IO manages real-time communication.
4. Online users are tracked through active socket connections.
5. Messages are stored in MongoDB.
6. Cloudinary handles profile image uploads.

## 👨‍💻 Author

**Sudhakar Kumar**

- GitHub: [@kumar-sudhakar](https://github.com/kumar-sudhakar)
- LinkedIn: [Sudhakar Kumar](https://linkedin.com/in/sudhakar-kumar-a23268349)

---

⭐ If you find this project useful, consider giving it a star!
