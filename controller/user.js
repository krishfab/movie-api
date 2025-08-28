const User = require("../models/User");
const bcrypt = require("bcrypt");
const auth = require("../auth");

module.exports.register = async (req, res) => {
  try {
    let { email, password, isAdmin } = req.body;

    if (!email || !password) {
      return res.status(400).send({ message: "Email and password are required" });
    }

    email = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).send({ message: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashed, isAdmin: isAdmin || false });
    await user.save();

    return res.status(201).send({ message: "User registered successfully" });
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

module.exports.login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({ message: "Email and password are required" });
    }

    email = email.trim().toLowerCase();

    const user = await User.findOne({ email });
    if (!user) return res.status(404).send({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).send({ message: "Invalid credentials" });

    const token = auth.createAccessToken(user);

    return res.status(200).send({
      access: token,
      user: {
        id: user._id,
        email: user.email,
        isAdmin: user.isAdmin
      }
    });
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};
