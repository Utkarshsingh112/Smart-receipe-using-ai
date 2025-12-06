# Smart Recipe Explorer - MERN Stack Application

A full-stack recipe management application built with MERN stack (MongoDB, Express, React, Node.js) featuring AI-powered recipe suggestions and simplification.

## 🎯 Features

- **Recipe Management**: Browse, search, and filter recipes
- **Advanced Search**: Filter by cuisine, difficulty, prep time, tags, and ingredients
- **AI-Powered Suggestions**: Get recipe ideas based on available ingredients
- **AI Recipe Simplification**: Simplify complex recipe instructions for beginners
- **Beautiful UI**: Modern, responsive design with dark mode support

## 📁 Project Structure

```
recipe-explorer-with-ai/
├── backend/                 # Express backend server
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── scripts/            # Database seeding script
│   ├── server.js           # Express server entry point
│   └── package.json        # Backend dependencies
├── app/                    # Next.js frontend (React)
│   ├── api/                # (Legacy Next.js API routes - not used)
│   ├── components/         # React components
│   └── ...
├── components/             # Shared React components
├── lib/                    # Utilities and types
└── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/recipe-explorer
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   **For MongoDB Atlas (Cloud):**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recipe-explorer
   ```

4. **Start MongoDB:**
   
   If using local MongoDB, make sure MongoDB is running:
   ```bash
   # On Windows
   mongod
   
   # On Mac/Linux
   sudo systemctl start mongod
   # or
   brew services start mongodb-community
   ```

5. **Seed the database:**
   ```bash
   npm run seed
   ```
   This will populate MongoDB with sample recipes.

6. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate back to root directory:**
   ```bash
   cd ..
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   The frontend will run on `http://localhost:3000`

## 🔧 Configuration

### Backend Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `NODE_ENV` | Environment (development/production) | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/recipe-explorer` |
| `OPENAI_API_KEY` | OpenAI API key for AI features | **Required** |

### Frontend Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:5000` |

## 📡 API Endpoints

### Recipes

- `GET /api/recipes` - Get all recipes (supports query parameters for filtering)
  - Query params: `query`, `cuisine`, `isVegetarian`, `maxPrepTime`, `difficulty`, `tags`, `ingredients`
- `GET /api/recipes/:id` - Get a single recipe by ID

### AI Endpoints

- `POST /api/ai/suggest` - Get recipe suggestions based on ingredients
  - Body: `{ "ingredients": ["chicken", "tomato", "onion"] }`
- `POST /api/ai/simplify` - Simplify recipe instructions
  - Body: `{ "instructions": "...", "recipeName": "Recipe Name" }`

### Health Check

- `GET /health` - Check if backend is running

## 🧪 Testing the API

You can test the API using:

1. **Browser**: Navigate to `http://localhost:5000/health`
2. **cURL**:
   ```bash
   # Get all recipes
   curl http://localhost:5000/api/recipes
   
   # Get filtered recipes
   curl "http://localhost:5000/api/recipes?cuisine=Indian&isVegetarian=true"
   
   # Get single recipe
   curl http://localhost:5000/api/recipes/rec_101
   ```

3. **Postman**: Import the API collection (see API Documentation section)

## 🎨 Features Overview

### Recipe Search & Filter
- Search by recipe name or ingredients
- Filter by cuisine type
- Filter by vegetarian/non-vegetarian
- Filter by maximum prep time
- Filter by difficulty level (easy, medium, hard)
- Filter by tags and ingredients

### AI Features

**1. Recipe Suggestions**
- Input your available ingredients
- Get AI-generated recipe suggestions with descriptions, cooking time, and difficulty

**2. Recipe Simplification**
- Select any recipe
- Click "Simplify with AI" button
- Get beginner-friendly instructions with tips and common mistakes to avoid

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **OpenAI API** - AI/ML capabilities
- **CORS** - Cross-origin resource sharing

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **SWR** - Data fetching

## 📝 Database Schema

### Recipe Model

```javascript
{
  id: String (unique),
  name: String,
  cuisine: String,
  isVegetarian: Boolean,
  prepTimeMinutes: Number,
  ingredients: [String],
  difficulty: 'easy' | 'medium' | 'hard',
  instructions: String,
  tags: [String],
  image: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Notes

- Never commit `.env` files to version control
- Keep your OpenAI API key secure
- Use environment variables for all sensitive data
- In production, use proper authentication and authorization

## 📦 Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Ensure MongoDB is accessible (MongoDB Atlas recommended)
3. Deploy to platforms like:
   - Heroku
   - Railway
   - Render
   - DigitalOcean

### Frontend Deployment

1. Set `NEXT_PUBLIC_API_URL` to your backend URL
2. Deploy to platforms like:
   - Vercel (recommended for Next.js)
   - Netlify
   - AWS Amplify

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify MongoDB connection string in `.env`
- Ensure port 5000 is not in use

### Frontend can't connect to backend
- Verify backend is running on `http://localhost:5000`
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS configuration in backend

### AI features not working
- Verify `OPENAI_API_KEY` is set correctly
- Check OpenAI API quota/billing
- Review error messages in backend console

### Recipes not loading
- Run seed script: `cd backend && npm run seed`
- Check MongoDB connection
- Verify database name matches connection string

## 📚 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)

## 👨‍💻 Development

### Running in Development Mode

**Backend:**
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

**Frontend:**
```bash
npm run dev
```

### Building for Production

**Frontend:**
```bash
npm run build
npm start
```

**Backend:**
```bash
cd backend
NODE_ENV=production npm start
```


