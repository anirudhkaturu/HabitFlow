import express from "express";
import "dotenv/config"

import { connectDb } from "./db/db_init.js";

import userRouter from "./routes/user.router.js";
import habitRouter from "./routes/habit.router.js";

const PORT = process.env.PORT || 8080;
const app = express();

app.use(express.json()); 

app.use("/api/users", userRouter);
app.use("/api/habits", habitRouter);

connectDb(process.env.MONGO_DB!).then(() => {
  console.log("Successfully Connceted to MongoDB");
  app.listen(PORT, () => {
    console.log(`Server has started on http://localhost:${PORT}`);
  });
}).catch((error) => {
  console.error("Error: ", error);
});

