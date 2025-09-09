#!/usr/bin/env python3
"""
Simple script to start Courseal Learning Platform servers and clear caches
"""

import subprocess
import sys
import os
import time
import webbrowser
from pathlib import Path

def run_command(command, cwd=None, shell=True):
    """Run a command and return the result"""
    try:
        print(f"Running: {command}")
        if cwd:
            print(f"Working directory: {cwd}")
        
        process = subprocess.Popen(
            command,
            cwd=cwd,
            shell=shell,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        return process
    except Exception as e:
        print(f"Error running command: {e}")
        return None

def clear_browser_cache():
    """Clear browser cache instructions"""
    print("\n" + "="*50)
    print("🧹 CLEAR BROWSER CACHE")
    print("="*50)
    print("1. Press Ctrl+Shift+R (Hard refresh)")
    print("2. Or open Developer Tools (F12) → Network tab → Check 'Disable cache'")
    print("3. Or manually clear cache in browser settings")
    print("\nPress Enter after clearing cache...")
    input()

def start_backend():
    """Start Laravel backend server"""
    print("\n" + "="*50)
    print("🚀 STARTING BACKEND SERVER")
    print("="*50)
    
    backend_path = Path("backend")
    if not backend_path.exists():
        print("❌ Backend directory not found!")
        return None
    
    # Start Laravel server
    command = "php artisan serve --port=8002"
    process = run_command(command, cwd=backend_path)
    
    if process:
        print("✅ Backend server starting on http://localhost:8002")
        return process
    else:
        print("❌ Failed to start backend server")
        return None

def start_frontend():
    """Start React frontend server"""
    print("\n" + "="*50)
    print("🚀 STARTING FRONTEND SERVER")
    print("="*50)
    
    frontend_path = Path("frontend")
    if not frontend_path.exists():
        print("❌ Frontend directory not found!")
        return None
    
    # Start React development server
    command = "npm run dev"
    process = run_command(command, cwd=frontend_path)
    
    if process:
        print("✅ Frontend server starting on http://localhost:3000")
        return process
    else:
        print("❌ Failed to start frontend server")
        return None

def main():
    """Main function"""
    print("🎓 Courseal Learning Platform Server Starter")
    print("="*50)
    
    # Check if we're in the right directory
    if not Path("backend").exists() or not Path("frontend").exists():
        print("❌ Please run this script from the project root directory")
        print("   (The directory containing 'backend' and 'frontend' folders)")
        return
    
    # Clear browser cache first
    clear_browser_cache()
    
    # Start backend server
    backend_process = start_backend()
    if not backend_process:
        return
    
    # Wait a moment for backend to start
    print("\n⏳ Waiting for backend to start...")
    time.sleep(3)
    
    # Start frontend server
    frontend_process = start_frontend()
    if not frontend_process:
        backend_process.terminate()
        return
    
    # Wait for frontend to start
    print("\n⏳ Waiting for frontend to start...")
    time.sleep(5)
    
    print("\n" + "="*50)
    print("✅ SERVERS STARTED SUCCESSFULLY!")
    print("="*50)
    print("🌐 Frontend: http://localhost:3000")
    print("🔧 Backend API: http://localhost:8002/api")
    print("📚 Backend: http://localhost:8002")
    print("\nPress Ctrl+C to stop all servers")
    
    # Open browser
    try:
        webbrowser.open("http://localhost:3000")
        print("🌐 Browser opened automatically")
    except:
        print("⚠️ Could not open browser automatically")
    
    try:
        # Keep the script running
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n\n🛑 Stopping servers...")
        if backend_process:
            backend_process.terminate()
        if frontend_process:
            frontend_process.terminate()
        print("✅ Servers stopped")

if __name__ == "__main__":
    main()