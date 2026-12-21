import jsonwebtoken from "jsonwebtoken";

export const requireDeveloper = (req, res, next) => {
  const authorization = req.headers.authorization;
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : req.cookies?.developerToken;

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Authentication required" });
  }

  if (!process.env.JWT_SECRET) {
    return res
      .status(500)
      .json({ success: false, message: "Authentication is not configured" });
  }

  try {
    const payload = jsonwebtoken.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    const developerId = Number(payload.id);
    if (
      payload.type !== "developer" ||
      typeof payload.id !== "string" ||
      !/^[1-9]\d*$/.test(payload.id) ||
      !Number.isSafeInteger(developerId)
    ) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid authentication token" });
    }

    req.developer = { id: developerId };
    return next();
  } catch {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};
