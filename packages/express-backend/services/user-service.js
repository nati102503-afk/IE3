import User from "../models/user.js";

export const findAllUsers = () => User.find();

export const findUserById = (id) => User.findById(id);

export const createUser = (user) => User.create(user);

export const findUsersByName = (name) => User.find({ name });

export const findUsersByJob = (job) => User.find({ job });

export const findUsersByNameAndJob = (name, job) =>
  User.find({ name, job });

export const deleteUserById = (id) =>
  User.findByIdAndDelete(id);
