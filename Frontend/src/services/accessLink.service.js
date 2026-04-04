import { MOCK_RECORDS } from '../mockData';

export const accessLinkService = {
  // Create a new share link
  create: async ({ recordIds, sharedWith, permission, expiryDays }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { 
      success: true, 
      data: { 
        link: {
          id: `link_${Date.now()}`,
          recordIds,
          sharedWith,
          permission,
          expiryDays,
          token: `share_token_${Date.now()}`,
          createdAt: new Date().toISOString()
        } 
      } 
    };
  },

  // Get all my active links
  getAll: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true, data: [] };
  },

  // Access records via public token (no auth needed)
  accessByToken: async (token) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, data: MOCK_RECORDS.filter(r => r.shared) };
  },

  // Revoke a link
  revoke: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, message: 'Link revoked' };
  },

  // Delete a link
  delete: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, message: 'Link deleted' };
  },
};