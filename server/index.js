import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { MongoMemoryServer } from "mongodb-memory-server";
import postRoutes from "./routes/posts.js";
import userRoutes from "./routes/users.js";

const app = express();
dotenv.config();

app.use(bodyParser.json({ limit: '30mb', extended: true }))
app.use(bodyParser.urlencoded({ limit: '30mb', extended: true }))
app.use(cors());

app.use('/posts', postRoutes);
app.use('/user', userRoutes);
app.get('/', (req, res) => {
    res.send("App Is Running");
});

const CONNECTION_URL = process.env.MONGO

const PORT = process.env.PORT;

let memoryServer;

const startServer = async () => {
    try {
        await mongoose.connect(CONNECTION_URL, { useNewUrlParser: true, useUnifiedTopology: true, });
    } catch (error) {
        console.log(error.message);
        memoryServer = await MongoMemoryServer.create();
        await mongoose.connect(memoryServer.getUri(), { useNewUrlParser: true, useUnifiedTopology: true, });
    }

    app.listen(PORT, () => console.log(`Server running on port:${PORT}`));
};

startServer().catch((error) => console.log(error.message));



export default app;

