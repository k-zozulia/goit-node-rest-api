import * as authService from "../services/authServices.js";
import HttpError from "../helpers/HttpError.js";

// POST /api/auth/register
export async function register(req, res, next) {
  try {
    const result = await authService.registerUser(req.body);

    if (result.error) {
      throw HttpError(result.status, result.error);
    }

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

// POST /api/auth/login
export async function login(req, res, next) {
  try {
    const result = await authService.loginUser(req.body);

    if (result.error) {
      throw HttpError(result.status, result.error);
    }

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

// POST /api/auth/logout
export async function logout(req, res, next) {
  try {
    const result = await authService.logoutUser(req.user.id);

    if (result.error) {
      throw HttpError(result.status, result.error);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

// GET /api/auth/current
export async function getCurrentUser(req, res, next) {
  try {
    const { email, subscription, avatarURL } = req.user;

    res.status(200).json({
      email,
      subscription,
      avatarURL,
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/auth/subscription
export async function updateSubscription(req, res, next) {
  try {
    const { subscription } = req.body;
    const result = await authService.updateUserSubscription(
      req.user.id,
      subscription
    );

    if (result.error) {
      throw HttpError(result.status, result.error);
    }

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

// PATCH /api/auth/avatars
export async function updateAvatar(req, res, next) {
  try {
    if (!req.file) {
      throw HttpError(400, "File is required");
    }

    const result = await authService.updateAvatar(req.user.id, req.file);

    if (result.error) {
      throw HttpError(result.status, result.error);
    }

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}