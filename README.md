# 🎬 Netflix Clone

A full-stack Netflix-inspired web application where users can browse
movies, search titles, manage a personal watchlist, and receive
AI-powered movie recommendations.

## 🌐 Live Demo

**Live Application:** http://13.50.94.251/

------------------------------------------------------------------------

## 📖 About the Project

Netflix Clone is a full-stack movie web application inspired by Netflix.
Users can browse trending, popular, and upcoming movies, search for
movies, maintain a personal watchlist, and receive AI-powered movie
recommendations based on their preferences. The application includes
user authentication using JWT and is deployed on AWS EC2 using Nginx and
PM2.

------------------------------------------------------------------------

## ✨ Features

-   🔐 User Authentication (Sign Up, Sign In and Logout)
-   🎬 Displays Trending, Popular and Upcoming movies using the TMDB API
-   🔍 Search movies by title
-   📄 View detailed movie information
-   ❤️ Add and remove movies from a personal watchlist
-   🤖 AI-powered movie recommendations using Google Gemini
-   🎨 Responsive user interface
-   ☁️ Deployed on AWS EC2 using Nginx and PM2

------------------------------------------------------------------------

## 🛠️ Tech Stack

### Frontend

-   React
-   Vite
-   React Router
-   Tailwind CSS
-   Zustand
-   Axios

### Backend

-   Node.js
-   Express.js

### Database

-   MongoDB Atlas
-   Mongoose

### Authentication

-   JSON Web Token (JWT)
-   HTTP-only Cookies

### APIs

-   TMDB API
-   Google Gemini API

### Deployment

-   AWS EC2
-   Nginx
-   PM2

------------------------------------------------------------------------

## 🏗️ Architecture

The React frontend communicates with an Express.js backend for
authentication and user data management. Movie information is fetched
from the TMDB API, while AI-powered movie recommendations are generated
using the Google Gemini API.

------------------------------------------------------------------------

## 📂 Project Structure

``` text
Netflix-Clone/
│
├── Frontend/
├── Backend/
└── README.md
```

------------------------------------------------------------------------

## 📸 Screenshots

Create a folder named **screenshots** in your repository and add these
files:

-   homepage.png
-   signin.png
-   search.png
-   watchlist.png
-   ai-recommendations.png

Then the README will automatically display them:

![Homepage](screenshots/homepage.png)

![Authentication](screenshots/signin.png)

![Search](screenshots/search.png)

![Watchlist](screenshots/watchlist.png)

![AI Recommendations](screenshots/ai-recommendations.png)

------------------------------------------------------------------------

## 🚀 Installation

``` bash
git clone <repository-url>
cd Netflix-Clone
```

Install frontend:

``` bash
cd Frontend
npm install
```

Install backend:

``` bash
cd ../Backend
npm install
```

Run backend:

``` bash
npm run dev
```

Run frontend:

``` bash
cd ../Frontend
npm run dev
```

------------------------------------------------------------------------

## 🔑 Environment Variables

Frontend

``` env
VITE_GOOGLE_GENAI_API_KEY=YOUR_API_KEY
```

Backend

``` env
PORT=
MONGO_URI=
JWT_SECRET=
CLIENT_URL=
TMDB_BEARER_TOKEN=
```

------------------------------------------------------------------------

## 💡 Future Improvements

-   Improve mobile navigation
-   Better loading animations
-   AI recommendation retry mechanism
-   Movie trailers
-   Better filtering options

------------------------------------------------------------------------

## 📝 Notes

This project uses the free Google Gemini API for AI recommendations.
Occasionally, the AI service may be temporarily unavailable due to API
rate limits or high demand.

------------------------------------------------------------------------

## 👨‍💻 Author

**Sayan Bandyopadhyay**
