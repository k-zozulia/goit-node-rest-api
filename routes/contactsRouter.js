import express from "express";
import * as contactsController from "../controllers/contactsControllers.js";
import validateBody from "../helpers/validateBody.js";
import {
  createContactSchema,
  updateContactSchema,
  updateFavoriteSchema,
} from "../schemas/contactsSchemas.js";

const contactsRouter = express.Router();

contactsRouter.get("/", contactsController.getAllContacts);

contactsRouter.get("/:id", contactsController.getOneContact);

contactsRouter.delete("/:id", contactsController.deleteContact);

contactsRouter.post(
  "/",
  validateBody(createContactSchema),
  contactsController.createContact
);

contactsRouter.put(
  "/:id",
  validateBody(updateContactSchema),
  contactsController.updateContact
);

contactsRouter.patch(
  "/:contactId/favorite",
  validateBody(updateFavoriteSchema),
  contactsController.updateStatusContact
);

export default contactsRouter;