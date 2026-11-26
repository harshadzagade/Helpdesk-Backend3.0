const express = require('express');
const { getAuditLogs } = require('../controller/auditLogController');
const { verifyToken, allowRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', verifyToken, allowRoles('superadmin'), getAuditLogs);

module.exports = router;
