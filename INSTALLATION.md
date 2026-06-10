# 📦 Installation Guide - ADPQ Scheduler Visualizer

## Quick Start (Windows)

### Option 1: Automatic Setup (Recommended)
Simply double-click **`start-all.bat`** and everything will start automatically!

The script will:
1. Start the FastAPI backend server on `http://localhost:8000`
2. Start the Next.js frontend on `http://localhost:3000`
3. Open your browser to the application

---

## Manual Installation

### Prerequisites Check

**1. Node.js (Required)**
```bash
node --version
# Should show v18 or higher
```

If not installed, download from: https://nodejs.org/

**2. Python (Required)**
```bash
python --version
# Should show Python 3.8 or higher
```

If not installed, download from: https://www.python.org/downloads/

---

## Step-by-Step Setup

### Backend Setup

**1. Navigate to backend folder**
```bash
cd backend
```

**2. Install Python dependencies**
```bash
pip install -r requirements.txt
```

If you encounter permission errors, try:
```bash
pip install --user -r requirements.txt
```

**3. Start the backend server**
```bash
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

✅ Backend is now running on **http://localhost:8000**

Test it by visiting: http://localhost:8000 in your browser

---

### Frontend Setup

**1. Open a NEW terminal/command prompt**

**2. Navigate to frontend folder**
```bash
cd adpq-scheduler
```

**3. Install Node.js dependencies**
```bash
npm install
```

This may take 2-5 minutes depending on your internet speed.

**4. Start the development server**
```bash
npm run dev
```

You should see:
```
▲ Next.js 16.2.9
- Local:        http://localhost:3000
✓ Ready in 3.2s
```

✅ Frontend is now running on **http://localhost:3000**

---

## Verify Installation

### Check Backend API
1. Open browser to http://localhost:8000
2. You should see: `{"message": "ADPQ Scheduler API", "version": "1.0.0"}`

### Check Frontend
1. Open browser to http://localhost:3000
2. You should see the landing page with:
   - Animated particles
   - 3D CPU visualization
   - "ADPQ Scheduler" title
   - Navigation menu

---

## Troubleshooting

### Backend Issues

**Problem: "Python is not recognized"**
- Solution: Install Python and add it to PATH during installation

**Problem: "No module named 'fastapi'"**
- Solution: Run `pip install -r requirements.txt` again

**Problem: "Port 8000 already in use"**
- Solution: Close other applications using port 8000, or edit `backend/main.py`:
```python
uvicorn.run(app, host="0.0.0.0", port=8001)  # Change port
```
Then update `adpq-scheduler/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8001
```

### Frontend Issues

**Problem: "npm is not recognized"**
- Solution: Install Node.js and restart your terminal

**Problem: "Port 3000 already in use"**
- Solution: The terminal will ask if you want to use a different port. Type 'y' for yes

**Problem: "Module not found" errors**
- Solution: Delete `node_modules` and reinstall:
```bash
rm -rf node_modules
npm install
```

**Problem: Backend connection failed**
- Check if backend is running on http://localhost:8000
- Check `.env.local` file has correct API URL
- Disable firewall/antivirus temporarily

### Browser Issues

**Problem: Blank page or loading forever**
- Clear browser cache (Ctrl + Shift + Delete)
- Try a different browser (Chrome, Firefox, Edge)
- Check browser console (F12) for errors

**Problem: 3D visualization not showing**
- Your browser may not support WebGL
- Update your graphics drivers
- Try Chrome or Firefox

---

## Development vs Production

### Development Mode (Current)
- Hot reload enabled
- Detailed error messages
- Debugging tools available

### Production Build
```bash
cd adpq-scheduler
npm run build
npm start
```

---

## Project Structure

```
sjf/
├── adpq-scheduler/          # Frontend Next.js app
│   ├── app/                # Pages and components
│   ├── public/             # Static files
│   ├── .env.local         # Environment config
│   └── package.json       # Dependencies
├── backend/                # Backend FastAPI
│   ├── main.py            # API server
│   └── requirements.txt   # Python packages
├── start-all.bat          # Start both servers
├── start-frontend.bat     # Start only frontend
├── start-backend.bat      # Start only backend
└── README.md              # Documentation
```

---

## Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (No .env needed)
Backend runs on port 8000 by default. To change, edit `backend/main.py`.

---

## Next Steps

After installation:

1. **Test the simulator**
   - Go to http://localhost:3000/simulator
   - Add some processes
   - Click "Run Simulation"

2. **Explore the pages**
   - Landing page (/)
   - About page (/about)
   - Simulator (/simulator)

3. **Customize**
   - Update team information in `/app/about/page.tsx`
   - Modify colors in `/app/globals.css`
   - Adjust algorithm in `/backend/main.py`

---

## Support

If you encounter any issues not covered here:

1. Check the console output for error messages
2. Verify all prerequisites are installed correctly
3. Try the troubleshooting steps above
4. Check the README.md for additional information

---

## Quick Reference Commands

```bash
# Start backend
cd backend
python main.py

# Start frontend (new terminal)
cd adpq-scheduler
npm run dev

# Install backend dependencies
pip install -r requirements.txt

# Install frontend dependencies
npm install

# Build for production
npm run build
npm start
```

---

**Ready to go!** 🚀

Visit **http://localhost:3000** to see your ADPQ Scheduler in action!
