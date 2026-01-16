const orezarRouter = require("./orezar");
const express = require("express");
const router = express.Router();

router.use("/orezar", orezarRouter);

module.exports = router;