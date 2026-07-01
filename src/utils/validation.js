export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateForm = (data) => {
  const errors = {};

  if (!data.name || data.name.trim() === '') {
    errors.name = 'โปรดใส่ชื่อของคุณ';
  }

  if (!data.email || data.email.trim() === '') {
    errors.email = 'โปรดใส่อีเมลของคุณ';
  } else if (!validateEmail(data.email)) {
    errors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
  }

  if (!data.movie) {
    errors.movie = 'กรุณาเลือกหนังที่คุณชอบ';
  }

  return errors;
};
