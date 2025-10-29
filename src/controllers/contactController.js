import {
  createContactService,
  getAllContactsService,
  getContactByIdService,
  updateContactService,
  deleteContactService,
} from "../services/contactService.js";
import { sendContactEmail } from "../services/emailService.js";

// 📨 POST - Create new contact
export const createContact = async (req, res) => {
  try {
    const contact = await createContactService(req.body);
    
    // Send email notification (non-blocking)
    sendContactEmail(req.body).catch(err => 
      console.log('Email failed but contact saved:', err.message)
    );
    
    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      data: contact,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📋 GET - All contacts
export const getContacts = async (req, res) => {
  try {
    const contacts = await getAllContactsService();
    res.status(200).json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔍 GET - Contact by ID
export const getContactById = async (req, res) => {
  try {
    const contact = await getContactByIdService(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: "Contact not found" });
    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✏️ PUT - Update contact
export const updateContact = async (req, res) => {
  try {
    const contact = await updateContactService(req.params.id, req.body);
    if (!contact) return res.status(404).json({ success: false, message: "Contact not found" });
    res.status(200).json({ success: true, message: "Contact updated successfully", data: contact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ❌ DELETE - Delete contact
export const deleteContact = async (req, res) => {
  try {
    const contact = await deleteContactService(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: "Contact not found" });
    res.status(200).json({ success: true, message: "Contact deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
