const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const db = require("./config/db");
const port = process.env.PORT;
const models = require("./models");
const router = require("./routes");

app.use(express.json());

app.get("/", async (req, res) => {
    return res.status(200).send("merge");
})

app.get("/reset", async (req, res) => {
    try {
        await db.sync({ force: true });
        return res.status(200).json({ message: "Baza de date a fost resetata cu succes" });
    } catch(err) {
        console.log(err);
        return res.status(500).send("Server error");
    }
})

app.use("/api", router);

app.listen(port, () => {
    console.log(`Serverul ruleaza pe http://localhost:${port}`);
});