export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/; // Standard Indian 10-digit format
  return re.test(String(phone));
};

export const validateEnquiryForm = (values) => {
  let errors = {};
  
  if (!values.studentName?.trim()) errors.studentName = "Student name is required";
  if (!values.parentName?.trim()) errors.parentName = "Parent/Guardian name is required";
  
  if (!values.phone?.trim()) {
    errors.phone = "Phone number is required";
  } else if (!validatePhone(values.phone)) {
    errors.phone = "Invalid phone number (10 digits required)";
  }
  
  if (values.email && !validateEmail(values.email)) {
    errors.email = "Invalid email format";
  }
  
  if (!values.classApplied) errors.classApplied = "Please select a class";
  
  return errors;
};