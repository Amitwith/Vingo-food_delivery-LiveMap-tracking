const jwt = require("jsonwebtoken");

const getToken = async (userId) => {
  try {
    const token = await jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    return token;
  } catch (error) {
    console.log(`Token Generation Error : ${error} `);
  }
};

module.exports = getToken;
