import Contact from "../models/Contact.js";
import { Op } from "sequelize";

export async function listContacts(userId, { page = 1, limit = 20, favorite } = {}) {
  const offset = (page - 1) * limit;
  
  const where = { owner: userId };

  if (favorite !== undefined) {
    where.favorite = favorite === "true";
  }

  const { count, rows } = await Contact.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset: parseInt(offset),
  });

  return {
    contacts: rows,
    total: count,
    page: parseInt(page),
    limit: parseInt(limit),
  };
}

export async function getContactById(contactId, userId) {
  return await Contact.findOne({
    where: {
      id: contactId,
      owner: userId,
    },
  });
}

export async function removeContact(contactId, userId) {
  const contact = await Contact.findOne({
    where: {
      id: contactId,
      owner: userId,
    },
  });

  if (!contact) {
    return null;
  }

  await contact.destroy();
  return contact;
}

export async function addContact(data, userId) {
  return await Contact.create({
    ...data,
    owner: userId,
  });
}

export async function updateContact(contactId, data, userId) {
  const contact = await Contact.findOne({
    where: {
      id: contactId,
      owner: userId,
    },
  });

  if (!contact) {
    return null;
  }

  await contact.update(data);
  return contact;
}

export async function updateStatusContact(contactId, favorite, userId) {
  const contact = await Contact.findOne({
    where: {
      id: contactId,
      owner: userId,
    },
  });

  if (!contact) {
    return null;
  }

  contact.favorite = favorite;
  await contact.save();
  return contact;
}