
const authService = require("../services/authService");

function login(req, res, next) {
  try {
    const { phone, password } = req.body;

    const result = authService.login(phone, password);

    if (!result) {
      return res.status(401).json({
        error: "Invalid phone number or password",
      });
    }

    return res.status(200).json({
      message: "Login successful",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  login,
};
