const Notification = require('../models/Notification');
const { admin, initFirebase } = require('../config/firebase');

const createNotification = async ({ user, title, message, type = 'general', pushToken }) => {
  const notification = await Notification.create({ user, title, message, type });

  initFirebase();
  if (pushToken && admin.apps.length) {
    try {
      await admin.messaging().send({
        token: pushToken,
        notification: { title, body: message },
        data: { type }
      });
    } catch (err) {
      console.warn('Push notification failed:', err.message);
    }
  }

  return notification;
};

module.exports = { createNotification };
