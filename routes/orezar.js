const express = require("express");
const router = express.Router();
const { orezarController } = require("../controllers");
// const camatarController = require("../controllers").camatarController;

router.post("/createOrezar", orezarController.createOrezar);

module.exports = router;