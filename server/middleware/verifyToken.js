import jwt from "jsonwebtoken";
const verifyIdToken = (req, res, next) => {
  const secretToken = process.env.ACCESS_TOKEN_SECRET;
  const headerData = req.headers.authorization;
  if (!headerData || !headerData.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ success: false, message: "Unauthorized User: Missing or invalid token format!!!!" });
  }
  const token = headerData.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Unauthorized User: Token not found!!!!" });
  }
  jwt.verify(token, secretToken, (err, decoded) => {
    if (err) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Token!!!!" });
    }
    req.user = decoded;
    next();
  });
};
export default verifyIdToken;
