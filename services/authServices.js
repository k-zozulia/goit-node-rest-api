import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import gravatar from "gravatar";
import fs from "fs/promises";
import path from "path";
import User from "../models/User.js";

const { JWT_SECRET } = process.env;

export async function registerUser({ email, password }) {
  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) {
    return { error: "Email in use", status: 409 };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const avatarURL = gravatar.url(email, { s: "250", d: "retro" }, true);

  const user = await User.create({
    email,
    password: hashedPassword,
    avatarURL,
  });

  return {
    user: {
      email: user.email,
      subscription: user.subscription,
      avatarURL: user.avatarURL,
    },
  };
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ where: { email } });

  if (!user) {
    return { error: "Email or password is wrong", status: 401 };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return { error: "Email or password is wrong", status: 401 };
  }

  const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "23h" });

  user.token = token;
  await user.save();

  return {
    token,
    user: {
      email: user.email,
      subscription: user.subscription,
      avatarURL: user.avatarURL,
    },
  };
}

export async function logoutUser(userId) {
  const user = await User.findByPk(userId);

  if (!user) {
    return { error: "Not authorized", status: 401 };
  }

  user.token = null;
  await user.save();

  return { success: true };
}

export async function updateUserSubscription(userId, subscription) {
  const user = await User.findByPk(userId);

  if (!user) {
    return { error: "Not authorized", status: 401 };
  }

  user.subscription = subscription;
  await user.save();

  return {
    email: user.email,
    subscription: user.subscription,
  };
}

export async function updateAvatar(userId, file) {
  const user = await User.findByPk(userId);

  if (!user) {
    return { error: "Not authorized", status: 401 };
  }

  const tempPath = file.path;
  const ext = path.extname(file.originalname);
  const filename = `${userId}${ext}`;
  const avatarPath = path.join("public", "avatars", filename);

  try {
    await fs.rename(tempPath, avatarPath);

    const avatarURL = `/avatars/${filename}`;

    user.avatarURL = avatarURL;
    await user.save();

    return { avatarURL };
  } catch (error) {

    await fs.unlink(tempPath).catch(() => {});
    throw error;
  }
}