const { Op } = require('sequelize');
const AuditLog = require('../models/auditLog');
const Staff = require('../models/staff');

const toIntOrNull = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
};

exports.getAuditLogs = async (req, res) => {
  try {
    if (String(req.user?.role || '').toLowerCase() !== 'superadmin') {
      return res.status(403).json({ message: 'Only superadmin can view audit logs' });
    }

    const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
    const where = {};

    if (req.query.action) where.action = { [Op.iLike]: `%${String(req.query.action).trim()}%` };
    if (req.query.entityType) where.entityType = String(req.query.entityType).trim();

    const actorId = toIntOrNull(req.query.actorId);
    if (actorId !== null) where.actorId = actorId;

    const departmentId = toIntOrNull(req.query.departmentId);
    if (departmentId !== null) where.departmentId = departmentId;

    const rows = await AuditLog.findAll({
      where,
      order: [['createdAt', 'DESC']],
      limit,
      include: [
        {
          model: Staff,
          as: 'actor',
          attributes: ['id', 'firstname', 'middlename', 'lastname', 'email', 'role'],
          required: false,
        },
      ],
    });

    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch audit logs', error: err.message });
  }
};
