const User = require("../models/user");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).send("Email already registered");
    }

    await User.create({
      name,
      email,
      password,
    });

    return res.redirect("/login");
  } catch (err) {
    return res.status(500).send("Server error");
  }
}

async function handleUserLogin(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.render("login", {
        error: "Invalid Username or Password",
      });
    }

    const token = setUser(user);

    res.cookie("token", token, {
      httpOnly: true,
    });

    return res.redirect("/");
  } catch (err) {
    return res.status(500).send("Server error");
  }
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};