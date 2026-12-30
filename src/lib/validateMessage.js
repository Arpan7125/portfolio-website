/** Returns a message per invalid field, in the order the fields appear. */
export function validateMessage({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Enter an email address, like name@example.com';
  }
  if (!message.trim()) errors.message = 'Write a message';
  return errors;
}
