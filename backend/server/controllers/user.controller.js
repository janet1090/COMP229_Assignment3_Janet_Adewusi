import User from "../models/user.model.js";

const getErrorMessage = (error) => {
  return error.message || "Unable to complete the user request.";
};

// Create a regular user
const create = async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      role: "user",
    });

    await user.save();

    return res.status(201).json({
      message: "User created successfully.",
    });
  } catch (error) {
    return res.status(400).json({
      error: getErrorMessage(error),
    });
  }
};

// List users
const list = async (req, res) => {
  try {
    const users = await User.find().select(
      "name email role created updated"
    );

    return res.json(users);
  } catch (error) {
    return res.status(400).json({
      error: getErrorMessage(error),
    });
  }
};

// Find user by ID
const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        error: "User not found.",
      });
    }

    req.profile = user;
    next();
  } catch (error) {
    return res.status(400).json({
      error: "Invalid user id.",
    });
  }
};

// Read user details
const read = (req, res) => {
  return res.json({
    _id: req.profile._id,
    name: req.profile.name,
    email: req.profile.email,
    role: req.profile.role,
    created: req.profile.created,
    updated: req.profile.updated,
  });
};

// Update user
const update = async (req, res) => {
  try {
    const user = req.profile;

    if (req.body.name !== undefined) {
      user.name = req.body.name;
    }

    if (req.body.email !== undefined) {
      user.email = req.body.email;
    }

    if (req.body.password !== undefined) {
      user.password = req.body.password;
    }

    user.updated = Date.now();

    await user.save();

    return res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      updated: user.updated,
    });
  } catch (error) {
    return res.status(400).json({
      error: getErrorMessage(error),
    });
  }
};

// Delete a user
const remove = async (req, res) => {
  try {
    await req.profile.deleteOne();

    return res.json({
      message: "User deleted successfully.",
    });
  } catch (error) {
    return res.status(400).json({
      error: getErrorMessage(error),
    });
  }
};

// Delete all users
const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});

    return res.json({
      message: `${result.deletedCount} users deleted.`,
    });
  } catch (error) {
    return res.status(400).json({
      error: getErrorMessage(error),
    });
  }
};

export default {
  create,
  list,
  userByID,
  read,
  update,
  remove,
  removeAll,
};