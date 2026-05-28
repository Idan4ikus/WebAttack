import express from "express";
import cors from "cors";
import { GetAll } from "./DataReader.js";

const app = express();
const PORT = 3000;

app.use(cors());

app.get("/attacks", function(req, res) {
    const attacks = GetAll();

    res.json(attacks);
});

app.listen(PORT, function() {
    console.log("Server is running on port " + PORT);
});