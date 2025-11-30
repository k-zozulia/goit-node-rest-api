import * as contactsService from "../services/contactsServices.js";
import HttpError from "../helpers/HttpError.js";

// GET /api/contacts
export async function getAllContacts(req, res, next) {
  try {
    const userId = req.user.id;
    const { page, limit, favorite } = req.query;
    
    const result = await contactsService.listContacts(userId, {
      page,
      limit,
      favorite,
    });
    
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

// GET /api/contacts/:id
export async function getOneContact(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    const contact = await contactsService.getContactById(id, userId);

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
}

// DELETE /api/contacts/:id
export async function deleteContact(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    const contact = await contactsService.removeContact(id, userId);

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
}

// POST /api/contacts
export async function createContact(req, res, next) {
  try {
    const userId = req.user.id;
    const contact = await contactsService.addContact(req.body, userId);
    
    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
}

// PUT /api/contacts/:id
export async function updateContact(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const body = req.body;

    if (Object.keys(body).length === 0) {
      throw HttpError(400, "Body must have at least one field");
    }

    const contact = await contactsService.updateContact(id, body, userId);

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
}

// PATCH /api/contacts/:contactId/favorite
export async function updateStatusContact(req, res, next) {
  try {
    const { contactId } = req.params;
    const userId = req.user.id;
    const { favorite } = req.body;

    const contact = await contactsService.updateStatusContact(
      contactId,
      favorite,
      userId
    );

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
}