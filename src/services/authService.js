
const crypto = require("node:crypto");
const authRepository = require("../repositories/authRepository");
const { createToken } = require("../middleware/auth");
const { ValidationError } = require("../errors");

function login(phone, password) {
  if (
    typeof phone !== "string" ||
    typeof password !== "string" ||
    !phone.trim() ||
    !password
  ) {
    throw new ValidationError("Phone and password are required");
  }

  const user = authRepository.findUserByPhone(phone.trim());

  if (!user) {
    return null;
  }

  const [salt, storedHash] = user.password_hash.split(":");

  if (!salt || !storedHash || !/^[a-f0-9]+$/i.test(storedHash)) {
    return null;
  }

  const calculatedHash = crypto
    .scryptSync(password, salt, 64)
    .toString("hex");

  const storedBuffer = Buffer.from(storedHash, "hex");
  const calculatedBuffer = Buffer.from(calculatedHash, "hex");

  if (
    storedBuffer.length !== calculatedBuffer.length ||
    !crypto.timingSafeEqual(storedBuffer, calculatedBuffer)
  ) {
    return null;
  }

  const token = createToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      phone: user.phone,
      role: user.role,
    },
  };
}

module.exports = {
  login,
};
