export const VALIDATIONS = {
  PASSWORD: {
    min: 7,
    max: 128,
    REGEX:
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!#%*?&])[A-Za-z\\d@$!#%*?&]{8,}$",
    MESSAGE:
      "Password must be between 7 and 128 characters, and include at least one uppercase letter, one lowercase letter, one number, and one special character.",
  },
  REQUIRED: "This field is required.",
  TERMSCONDTIONS: "Please accept the terms and conditions.",
  FREEZE_ACCOUNT: "Please review and accept the terms and conditions to freeze your account.",
  OTP: {
    MIN: 6,
    MAX: 6,
    MESSAGE: "Please enter a valid 6-digit OTP.",
  },
  PHONE: {
    MIN: 10,
    MAX: 12,
    MESSAGE: "Please enter a valid phone number (10–12 digits).",
  },
  CONFIRM_PASSWORD: "Passwords do not match.",
  COMPLETE_VERIFICATION_FIRST: "Please complete the verification process first.",
  EMAIL: {
    REGEX: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
    MESSAGE: "Please enter a valid email address.",
  }
};
