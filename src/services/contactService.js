import Contact from "../models/contactModel.js";

// 📨 Create new contact
export const createContactService = async (data) => {
  const contact = new Contact(data);
  await contact.save();
  return contact;
};

// 📋 Get all contacts
export const getAllContactsService = async () => {
  return await Contact.find().sort({ createdAt: -1 });
};

// 🔍 Get contact by ID
export const getContactByIdService = async (id) => {
  return await Contact.findById(id);
};

// ✏️ Update contact
export const updateContactService = async (id, data) => {
  return await Contact.findByIdAndUpdate(id, data, { new: true });
};

// ❌ Delete contact
export const deleteContactService = async (id) => {
  return await Contact.findByIdAndDelete(id);
};
