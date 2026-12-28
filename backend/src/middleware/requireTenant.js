import jsonwebtoken from "jsonwebtoken";

const isUuid = (value) =>
  typeof value === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

export const requireTenant = (req, res, next) => {
  const projectId = req.params.projectId;
  const authorization = req.headers.authorization;
  const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : null;
  const secret = process.env.TENANT_JWT_SECRET || process.env.JWT_SECRET;

  if (!isUuid(projectId)) {
    return res.status(400).json({ success: false, message: "Invalid project id" });
  }
  if (!token) {
    return res.status(401).json({ success: false, message: "Tenant access token is required" });
  }
  if (!secret) {
    return res.status(500).json({ success: false, message: "Tenant authentication is not configured" });
  }

  try {
    const payload = jsonwebtoken.verify(token, secret, {
      algorithms: ["HS256"],
      issuer: "authconsole",
      audience: projectId,
    });

    if (
      payload.type !== "tenant" ||
      payload.projectId !== projectId ||
      !isUuid(payload.userId) ||
      !isUuid(payload.roleId) ||
      typeof payload.roleName !== "string"
    ) {
      return res.status(401).json({ success: false, message: "Invalid tenant access token" });
    }

    req.tenant = {
      userId: payload.userId,
      projectId: payload.projectId,
      roleId: payload.roleId,
      roleName: payload.roleName,
    };
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired tenant access token" });
  }
};

export const requireTenantRole = (...allowedRoles) => (req, res, next) => {
  if (!req.tenant) {
    return res.status(401).json({ success: false, message: "Tenant authentication is required" });
  }

  const roleName = req.tenant.roleName.trim().toLowerCase();
  if (!allowedRoles.some((role) => roleName === role.trim().toLowerCase())) {
    return res.status(403).json({ success: false, message: "Insufficient tenant permissions" });
  }

  return next();
};