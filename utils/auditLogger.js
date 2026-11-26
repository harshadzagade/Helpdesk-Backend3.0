const AuditLog = require('../models/auditLog');

const toIntOrNull = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
};

const recordAuditLog = async ({
  req,
  action,
  entityType,
  entityId = null,
  departmentId = null,
  oldValue = null,
  newValue = null,
  meta = null,
}) => {
  try {
    if (!action || !entityType) return null;

    return await AuditLog.create({
      actorId: toIntOrNull(req?.user?.id),
      actorRole: req?.user?.role || null,
      action,
      entityType,
      entityId: toIntOrNull(entityId),
      departmentId: toIntOrNull(departmentId),
      oldValue,
      newValue,
      meta,
    });
  } catch (err) {
    console.error('Audit log failed:', err.message);
    return null;
  }
};

module.exports = { recordAuditLog };
