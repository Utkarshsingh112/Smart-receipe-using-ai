# Quick Setup Guide

## 🚀 Quick Start

### Step 1: Backend Setup

1. **Navigate to backend:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file in `backend/` folder:**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/recipe-explorer
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Make sure MongoDB is running:**
   - Local MongoDB: Start `mongod` service
   - Or use MongoDB Atlas (cloud): Update `MONGODB_URI` in `.env`

5. **Seed the database:**
   ```bash
   npm run seed
   ```

6. **Start backend:**
   ```bash
   npm run dev
   ```
   
   ✅ Backend should now be running at `http://localhost:5000`

### Step 2: Frontend Setup

1. **Navigate back to root:**
   ```bash
   cd ..
   ```

2. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

3. **Create `.env.local` file in root folder:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Start frontend:**
   ```bash
   npm run dev
   ```
   
   ✅ Frontend should now be running at `http://localhost:3000`

## ✅ Verify Everything Works

1. **Check backend health:**
   - Open browser: `http://localhost:5000/health`
   - Should see: `{"status":"OK","message":"Recipe Explorer Backend is running"}`

2. **Check recipes endpoint:**
   - Open browser: `http://localhost:5000/api/recipes`
   - Should see JSON array of recipes

3. **Check frontend:**
   - Open browser: `http://localhost:3000`
   - Should see recipe explorer homepage with recipes

## 🔧 Troubleshooting

### Backend Issues

**Problem:** Cannot connect to MongoDB
- **Solution:** Make sure MongoDB is running or use MongoDB Atlas cloud database

**Problem:** OpenAI API errors
- **Solution:** Verify your `OPENAI_API_KEY` in backend `.env` file is correct

### Frontend Issues

**Problem:** Frontend can't load recipes
- **Solution:** 
  - Make sure backend is running on port 5000
  - Check `NEXT_PUBLIC_API_URL` in `.env.local` matches backend URL
  - Check browser console for CORS errors

**Problem:** CORS errors in browser
- **Solution:** Backend has CORS enabled, but make sure backend is running

## 📝 Important Notes

1. **Both servers must run simultaneously:**
   - Backend on port 5000
   - Frontend on port 3000

2. **Environment Variables:**
   - Backend `.env` file: Contains MongoDB URI and OpenAI API key
   - Frontend `.env.local` file: Contains backend API URL

3. **First Time Setup:**
   - Always run `npm run seed` in backend to populate database

4. **OpenAI API Key:**
   - Get free API key from: https://platform.openai.com/api-keys
   - Add credits to your OpenAI account to use AI features

## 🎯 Testing AI Features

1. **Recipe Suggestions:**
   - Go to `http://localhost:3000/ai-assistant`
   - Add some ingredients
   - Click "Get Recipe Suggestions"

2. **Recipe Simplification:**
   - Open any recipe detail page
   - Click "Simplify with AI" button
   - See simplified instructions

---


