const express = require("express");
const router = express.Router();

const {
  handleGenerateNewShortURL,
  handleRedirect,
  handleGetAnalytics,
} = require("../controllers/url");


router.post("/", handleGenerateNewShortURL);

router.get("/analytics/:shortId", handleGetAnalytics);

router.get("/:shortId", handleRedirect);

module.exports = router;