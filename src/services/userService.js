import User from "../models/userModel.js"; // MongoDB model

// Service logic (DB operations)
export const createUser = async (userData) => {
  const user = new User(userData);
  await user.save();
  return user;
};

export const getAllUsers = async () => {
  return await User.find();
};

export const getUserById = async (id) => {
  return await User.findById(id);
};

export const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};
