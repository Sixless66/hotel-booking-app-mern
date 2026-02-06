import express from "express"
import "dotenv/config"
import cors from "cors";
import connectDB from "./configs/db.js";
import {clerkMiddleware} from '@clerk/express'
import clerkWebhooks from "./controllers/clerkWebhooks.js";

const app = express();
app.use(cors())

// Middleware
app.use(express.json());
app.use(clerkMiddleware());

// API to listen to Cleark Webhooks
app.use('/api/clerk', clerkWebhooks);

const PORT  = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
    connectDB();
});