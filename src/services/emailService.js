import { emailConfig } from '../config/emailConfig.js';

export const sendContactEmail = async (contactData) => {
  try {
    const emailData = {
      service_id: emailConfig.serviceId,
      template_id: emailConfig.templateId,
      user_id: emailConfig.publicKey,
      template_params: {
        from_name: contactData.name,
        from_email: contactData.email,
        message: contactData.message,
        to_name: 'Admin',
      }
    };

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${emailConfig.privateKey}`,
      },
      body: JSON.stringify(emailData)
    });

    if (response.ok) {
      return { success: true, message: 'Email sent successfully' };
    } else {
      const errorText = await response.text();
      console.error('EmailJS Error:', errorText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (error) {
    console.error('Email sending failed:', error.message);
    return { success: false, message: 'Failed to send email' };
  }
};