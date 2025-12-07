import express from "express";
import * as authController from "../controllers/authControllers.js";
import validateBody from "../helpers/validateBody.js";
import {
  authSchema,
  resendVerificationSchema,
  updateSubscriptionSchema,
} from "../schemas/authSchemas.js";
import authenticate from "../middlewares/authenticate.js";
import upload from "../middlewares/upload.js";

const authRouter = express.Router();

authRouter.post(
  "/register",
  validateBody(authSchema),
  authController.register
);

authRouter.post("/login", validateBody(authSchema), authController.login);

authRouter.get("/verify/:verificationToken", authController.verifyEmail);

authRouter.post(
  "/verify",
  validateBody(resendVerificationSchema),
  authController.resendVerificationEmail
);

authRouter.post("/logout", authenticate, authController.logout);

authRouter.get("/current", authenticate, authController.getCurrentUser);

authRouter.patch(
  "/subscription",
  authenticate,
  validateBody(updateSubscriptionSchema),
  authController.updateSubscription
);

authRouter.patch(
  "/avatars",
  authenticate,
  upload.single("avatar"),
  authController.updateAvatar
);

export default authRouter;