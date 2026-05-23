const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Token Missing",
      });
    }

    // Extract token
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secretkey"
    );

    // attach user info to request
    req.user = decoded;

    next();
  } catch (err) {
    console.log("TOKEN ERROR:", err);

    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

module.exports = verifyToken;