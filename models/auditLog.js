const Sequelize = require('sequelize');
const sequelize = require('../config/db');
const Staff = require('./staff');

const AuditLog = sequelize.define(
  'auditLog',
  {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    actorId: {
      type: Sequelize.INTEGER,
      allowNull: true,
    },
    actorRole: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    action: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    entityType: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    entityId: {
      type: Sequelize.INTEGER,
      allowNull: true,
    },
    departmentId: {
      type: Sequelize.INTEGER,
      allowNull: true,
    },
    oldValue: {
      type: Sequelize.JSONB,
      allowNull: true,
    },
    newValue: {
      type: Sequelize.JSONB,
      allowNull: true,
    },
    meta: {
      type: Sequelize.JSONB,
      allowNull: true,
    },
  },
  {
    tableName: 'audit_logs',
    timestamps: true,
  }
);

AuditLog.belongsTo(Staff, {
  as: 'actor',
  foreignKey: 'actorId',
});

Staff.hasMany(AuditLog, {
  as: 'auditLogs',
  foreignKey: 'actorId',
});

module.exports = AuditLog;
