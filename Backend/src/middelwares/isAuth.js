const jwt = require("jsonwebtoken");

const isAuth = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Token not found" });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    console.log(decodedToken);

    req.userId = decodedToken.userId;

    next();
  } catch (error) {
    return res.status(401).json({
      message: `isAuth error: ${error.message}`,
    });
  }
};

module.exports = { isAuth };
