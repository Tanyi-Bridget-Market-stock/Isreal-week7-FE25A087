
const crypto = require("node:crypto");

const SESSION_SECRET =
  process.env.SESSION_SECRET || "development-secret-change-this";

function createToken(user) {
  const payload = Buffer.from(
    JSON.stringify({
      id: user.id,
      role: user.role,
      expiresAt: Date.now() + 60 * 60 * 1000,
    })
  ).toString("base64url");

  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

function requireRole(requiredRole) {
  return (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "Authentication required",
      });
    }

    const token = authorization.slice(7);
    const [payload, signature] = token.split(".");

    if (!payload || !signature) {
      return res.status(401).json({
        error: "Invalid authentication token",
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", SESSION_SECRET)
      .update(payload)
      .digest();

    let actualSignature;

    try {
      actualSignature = Buffer.from(signature, "base64url");
    } catch {
      return res.status(401).json({
        error: "Invalid authentication token",
      });
    }

    if (
      actualSignature.length !== expectedSignature.length ||
      !crypto.timingSafeEqual(actualSignature, expectedSignature)
    ) {
      return res.status(401).json({
        error: "Invalid authentication token",
      });
    }

    let user;

    try {
      user = JSON.parse(
        Buffer.from(payload, "base64url").toString("utf8")
      );
    } catch {
      return res.status(401).json({
        error: "Invalid authentication token",
      });
    }

    if (!user.id || !user.role || user.expiresAt < Date.now()) {
      return res.status(401).json({
        error: "Expired or invalid authentication token",
      });
    }

    req.user = {
      id: user.id,
      role: user.role,
    };

    if (req.user.role !== requiredRole) {
      return res.status(403).json({
        error: "You do not have permission to perform this action",
      });
    }

    next();
  };
}

module.exports = {
  createToken,
  requireRole,
};
