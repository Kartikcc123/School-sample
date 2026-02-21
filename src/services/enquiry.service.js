import { API_BASE_URL } from '../utils/constants';

export const enquiryService = {
  submit: async (formData) => {
    try {
      // Future Express integration:
      // const response = await fetch(`${API_BASE_URL}/enquiries`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      // return await response.json();

      // Simulated API response:
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log("Payload sent to API:", formData);
          resolve({ success: true, message: "Enquiry logged in database successfully." });
        }, 1000);
      });
    } catch (error) {
      console.error("Enquiry Service Error:", error);
      throw error;
    }
  }
};