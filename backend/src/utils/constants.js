const ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  OWNER: 'owner'
};

const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

module.exports = { ROLES, APPOINTMENT_STATUS };
