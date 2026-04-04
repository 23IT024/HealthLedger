import { MOCK_USERS } from '../mockData';

export const userService = {
  // Get own profile
  getProfile: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true, data: MOCK_USERS.patient };
  },

  // Update profile
  updateProfile: async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'Profile updated' };
  },

  // Search doctors
  getDoctors: async (params = {}) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, data: [MOCK_USERS.doctor] };
  },
};