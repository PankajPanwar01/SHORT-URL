const express = require("express");
const URL = require("../models/url");
const { restrictTo } = require("../middlewares/auth");

const router = express.Router();

// Admin: see all URLs
router.get("/admin/urls", restrictTo(["ADMIN"]), async (req, res) => {
  try {
    const allUrls = await URL.find({});
    return res.render("home", { urls: allUrls });
  } catch (err) {
    return res.status(500).send("Server error");
  }
});

// User: see only own URLs
router.get("/", restrictTo(["USER", "ADMIN"]), async (req, res) => {
  try {
    const filter =
      req.user?.role === "ADMIN" ? {} : { createdBy: req.user._id };

    const allUrls = await URL.find(filter);

    return res.render("home", { urls: allUrls });
  } catch (err) {
    return res.status(500).send("Server error");
  }
});

// Auth pages
router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.get("/login", (req, res) => {
  return res.render("login");
});

module.exports = router;
