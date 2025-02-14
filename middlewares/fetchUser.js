import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const fetchUser = (req, res, next) => {
  const token = req.header("authorization");
  console.log("Received Token:", token); // Debugging

  if (!token) {
    return res
      .status(401)
      .send({ error: "Please authenticate using a valid token" });
  }

  try {
    const tokenParts = token.split(" ");
    if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer") {
      console.error("Invalid Token Format:", token);
      return res.status(401).send({ error: "Invalid token format" });
    }

    const actualToken = tokenParts[1];
    console.log("Extracted Token:", actualToken);

    const data = jwt.verify(actualToken, process.env.JWT_SECRET);
    console.log("Decoded Token Data:", data);
    req.user = data.user;
    next();
  } catch (error) {
    console.error("JWT Verification Error:", error);
    res.status(401).send({ error: "Please authenticate using a valid token" });
  }
};


export default fetchUser;