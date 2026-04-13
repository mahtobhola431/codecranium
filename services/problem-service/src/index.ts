import express from "express";
import problemRoutes from "./routes/problem.routes.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Problem Service Running");
});


app.use("/problems", problemRoutes);

app.listen(5001, () => {
  console.log("Problem Service running on port 5001");
});