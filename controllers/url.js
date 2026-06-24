const shortid = require("shortid");
const Url = require("../models/url");

// Create Short URL
async function handleGenerateNewShortURL(req, res) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "url is required" });
    }

    // Basic validation
    if (!url.startsWith("http")) {
      return res.status(400).json({ error: "Invalid URL" });
    }

    const shortID = shortid.generate();

    await Url.create({
      shortId: shortID,
      redirectURL: url,
      visitHistory: [],
      createdBy: req.user?._id || null,
    });

    return res.render("home", { id: shortID });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}

// Redirect to original URL
async function handleRedirect(req, res) {
  try {
    const { shortId } = req.params;

    const entry = await Url.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: { timestamp: Date.now() },
        },
      },
      { returnDocument: "after" }
    );

    if (!entry) {
      return res.status(404).json({ error: "URL not found" });
    }

    return res.redirect(entry.redirectURL);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}

// Analytics
async function handleGetAnalytics(req, res) {
  try {
    const { shortId } = req.params;

    const result = await Url.findOne({ shortId });

    if (!result) {
      return res.status(404).json({ error: "URL not found" });
    }

    return res.json({
      totalClicks: result.visitHistory.length,
      analytics: result.visitHistory,
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
  handleGenerateNewShortURL,
  handleRedirect,
  handleGetAnalytics,
};