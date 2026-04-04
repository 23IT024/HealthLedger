import { MOCK_NOTIFICATIONS } from '../mockData';

export const notificationService = {
  getAll: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true, data: MOCK_NOTIFICATIONS };
  },

  markAsRead: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true, message: 'Notification marked as read' };
  },

  markAllAsRead: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, message: 'All notifications marked as read' };
  },
};