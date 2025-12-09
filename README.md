# BugFlow Tracker

A  MERN Stack Bug Tracking Web Application for efficient bug management and team collaboration.

## 🚀 Features

### 🔐 Authentication & Authorization
- JWT-based authentication system
- User registration and login
- Role-based access control (User/Admin)
- Protected routes and middleware
### Dashboard

### 🪲 Bug Management
- Create, read, update, and delete bugs
- Comprehensive bug details (title, description, category, severity, status)
- Bug assignment to team members
- Status tracking with timeline (Open → In Progress → Fixed → Testing → Closed)
- Tag system for better organization

![Bug Management Screenshot](./assets/bugs.png)
![Bug Details Screenshot](./assets/bug-details.png)


### 📊 Analytics Dashboard
- Interactive charts showing bug statistics
- Status distribution (Pie Chart)
- Category breakdown (Bar Chart)
- Severity analysis (Bar Chart)
- Summary statistics with trend indicators

![Dashboard Screenshot](./assets/dash.png)

### 👥 User Management
- Admin panel for user management
- Role assignment and permissions
- User profile management

![User Management Screenshot](./assets/add-user.png)
![Admin panel Screenshot](./assets/users.png)


### 🎨 Modern UI/UX
- Responsive design with Tailwind CSS
- Beautiful gradient backgrounds and glassmorphism effects
- Smooth animations and micro-interactions
- Toast notifications for user feedback
- Mobile-first responsive design


## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Router Dom** - Client-side routing
- **Chart.js & React-Chartjs-2** - Data visualization
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone https://github.com/IllaMANASA/bugflow-tracker
cd bugflow-tracker
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
npm run install-backend
```

### 4. Environment Configuration
Create a `.env` file in the `backend` directory:


### 5. Start MongoDB
Make sure MongoDB is running on your system:

### 6. Start the Application

Start Both Frontend and Backend Separately

# Terminal 1 - Start Backend Server
npm run server

# Terminal 2 - Start Frontend Development Server
npm run dev

### 7. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5001

### Bug Workflow
1. **Open** - Newly reported bug
2. **In Progress** - Bug is being worked on
3. **Fixed** - Bug has been resolved
4. **Closed** - Bug is verified as fixed and closed

![Dashboard Screenshot](./assets/my-bugs.png)
![Bug Create Screenshot](./assets/bug-create.png)
