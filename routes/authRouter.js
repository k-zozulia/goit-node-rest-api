import express from "express";
import * as authController from "../controllers/authControllers.js";
import validateBody from "../helpers/validateBody.js";
import { authSchema, updateSubscriptionSchema } from "../schemas/authSchemas.js";
import authenticate from "../middlewares/authenticate.js";

const authRouter = express.Router();

authRouter.post(
  "/register",
  validateBody(authSchema),
  authController.register
);

authRouter.post("/login", validateBody(authSchema), authController.login);

authRouter.post("/logout", authenticate, authController.logout);

authRouter.get("/current", authenticate, authController.getCurrentUser);

authRouter.patch(
  "/subscription",
  authenticate,
  validateBody(updateSubscriptionSchema),
  authController.updateSubscription
);

export default authRouter;