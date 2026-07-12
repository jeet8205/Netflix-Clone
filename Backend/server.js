import express from "express";
import dotenv from "dotenv";
import { connectToDB } from "./config/db.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./models/user.model.js"
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const TMDB_OPTIONS = {
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.TMDB_BEARER_TOKEN}`,
  },
};




const app = express();

function sanitizeUser(user) {
    const safeUser = user.toObject();
    delete safeUser.password;
    return safeUser;
}

app.use(express.json());

app.use(cookieParser());

app.use(cors({
    credentials: true,
    origin: process.env.CLIENT_URL 
}))

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Hello from Server!!! I am you backend server!!!!!!");
});

app.post("/api/signup", async(req, res) => {
    const {username, email, password } =req.body;
   
    try {
        if(!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        
        
        const emailExists = await User.findOne({email});
        if(emailExists) {
            return res.status(400).json({
                message: "User with this email already exists."
            });
        }

        
        const usernameExists = await User.findOne({username});
        if(usernameExists) {
            return res.status(400).json({
                message: "Username is taken. Please choose another username"
            });
        }

        const hashedPassword = await bcryptjs.hash(password, 10);

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
        })

        //JWT

        if(user) {
            const token = jwt.sign({ id: user._id}, process.env.JWT_SECRET, {expiresIn: "10d"});

            
            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });
        }
        
        console.log("user created");
        res.status(200).json({
            success: true,
            user: sanitizeUser(user),
            message: "User created successfully",
        })

    } catch (error) {
        res.status(400).json({
            message: `Couldn't create user: ${error.message
        }`
    });
    }

})

app.post("/api/signin", async(req, res) => {
    const {username, password} = req.body;

    try {

        if(!username || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const user = await User.findOne({username});
        if(!user) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        const isPasswordValid = await bcryptjs.compareSync(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        //JWT

        if(user) {
            const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "10d"});

            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict"
            });
        }

        return res.status(200).json({
            success: true,
            user: sanitizeUser(user),
            message: "User signed in successfully"
        })

    } catch (error) {
        res.status(400).json({
            message: `Couldn't sign in user: ${error.message}`
        });
    }
})

app.get("/api/fetchuser", async(req, res) => {
    const {token} = req.cookies;

    if(!token) {
        return res.status(401).json({
            success: false,
            message: "No token provided"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if(!decoded) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

        const user = await User.findById(decoded.id).select("-password");

        if(!user){
            return res.status(400).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user: user
        });

    } catch (error) {
        console.log("Error fetching user: ", error.message);
        return res.status(400).json({
            message: `Couldn't fetch user: ${error.message}`
        })
    }
})

app.post("/api/signout", async(req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        success: true,
        message: "User signed out successfully"
    })
})

app.post("/api/watchlist/add", async(req, res) => {
    try {
        const { userId, movieId } = req.body;

        const user = await User.findByIdAndUpdate(
            userId,
            { $addToSet: { watchlist: movieId } },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Movie added to watchlist successfully",
            watchlist: user.watchlist
        });
        
    } catch (error) {
        res.status(500).json({
            message: `Couldn't add movie to watchlist: ${error.message}`
        });
    }


})

app.get("/api/watchlist/:userId", async(req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        res.status(200).json({watchlist: user.watchlist});
    } catch (error) {
        res.status(500).json({
            message: `Couldn't fetch watchlist: ${error.message}`
        })
    }
})

app.post("/api/watchlist/remove", async (req, res) => {
    try {

        const { userId, movieId } = req.body;

        const user = await User.findByIdAndUpdate(
            userId,
            {
                $pull: {
                    watchlist: movieId
                }
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Movie removed from watchlist successfully",
            watchlist: user.watchlist
        });

    } catch (error) {

        res.status(500).json({
            message: `Couldn't remove movie from watchlist: ${error.message}`
        });

    }
});

app.get("/api/search", async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        q
      )}&language=en-US&page=1`,
      TMDB_OPTIONS
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data);

      return res.status(response.status).json(data);
    }

    res.status(200).json({
      success: true,
      results: data.results,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.listen(PORT, () => {
    connectToDB();
    console.log(`Server is running on http://localhost:${PORT}`);
});
