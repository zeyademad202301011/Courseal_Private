# Courseal Learning Platform

A comprehensive learning management system built with Laravel (backend) and React (frontend).

## 🚀 Quick Start

### Option 1: Windows Batch File (Recommended)
```bash
# Double-click this file or run from command line:
start_servers.bat
```

### Option 2: Python Script
```bash
python start_servers.py
```

### Option 3: Manual Start (Most Reliable)

#### Terminal 1 - Backend Server:
```bash
cd backend
php artisan serve --port=8002
```

#### Terminal 2 - Frontend Server:
```bash
cd frontend
npm run dev
```

## 🌐 Access URLs

- **Frontend:** http://localhost:3000 (or 3001 if 3000 is busy)
- **Backend:** http://localhost:8002
- **API:** http://localhost:8002/api

## 👥 User Roles

- **Student** - Browse and enroll in courses
- **Instructor** - Create and manage courses
- **Institution** - Represent educational institutions
- **Admin** - Platform administration

## 🛠️ Troubleshooting

### Common Issues:

1. **"npm not found" error:**
   - Make sure you're in the `frontend` directory
   - Verify Node.js and npm are installed: `npm --version`

2. **"php not found" error:**
   - Make sure you're in the `backend` directory
   - Verify PHP is installed: `php --version`

3. **Port already in use:**
   - Frontend will automatically try port 3001
   - Backend will show an error if port 8002 is busy

4. **Registration fails:**
   - Ensure both servers are running
   - Check browser console for errors
   - Verify backend API is responding

### Manual Verification:

```bash
# Check if servers are running
netstat -an | findstr ":3000\|:3001\|:8002"

# Test backend
curl http://localhost:8002

# Test frontend
curl http://localhost:3000
```

## 📁 Project Structure

```
Courseal Web/
├── backend/          # Laravel API
├── frontend/         # React App
├── start_servers.py  # Python startup script
├── start_servers.bat # Windows batch file
└── README.md        # This file
```

## 🔧 Development

### Backend (Laravel)
- PHP 8.2+
- Laravel 12
- MongoDB
- Laravel Sanctum

### Frontend (React)
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand (State Management)
- React Query

## 📝 Notes

- The platform has been converted from a job-finding site to a learning platform
- All job-related functionality has been replaced with course-based features
- User roles have been updated: `job_seeker` → `student`, `employer` → `instructor`
- Added `institution` role for educational institutions
