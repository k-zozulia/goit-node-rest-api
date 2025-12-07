import Joi from "joi";

export const authSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "any.required": "missing required email field",
    "string.email": "email must be valid",
    "string.empty": "email cannot be empty",
  }),
  password: Joi.string().min(6).required().messages({
    "any.required": "missing required password field",
    "string.min": "password must be at least 6 characters long",
    "string.empty": "password cannot be empty",
  }),
});

export const resendVerificationSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "any.required": "missing required field email",
    "string.email": "email must be valid",
    "string.empty": "email cannot be empty",
  }),
});

export const updateSubscriptionSchema = Joi.object({
  subscription: Joi.string()
    .valid("starter", "pro", "business")
    .required()
    .messages({
      "any.required": "missing required subscription field",
      "any.only": "subscription must be one of: starter, pro, business",
    }),
});