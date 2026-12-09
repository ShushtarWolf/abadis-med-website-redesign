import bcrypt from 'bcryptjs';

const ROUNDS = 12;

export async function hashPassword(plain) {
  return bcrypt.hash(plain, ROUNDS);
}

export async function verifyPassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

export function assertPasswordPolicy(password) {
  if (typeof password !== 'string' || password.length < 8) {
    throw new Error('رمز عبور باید حداقل ۸ کاراکتر باشد.');
  }
}