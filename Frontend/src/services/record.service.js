import { MOCK_RECORDS } from '../mockData';

export const recordService = {
  // Upload a medical record (multipart/form-data)
  upload: async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return { success: true, data: { record: { id: `rec_${Date.now()}`, ...Object.fromEntries(formData) } } };
  },

  // Get all records with optional filters
  getAll: async (params = {}) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, data: MOCK_RECORDS };
  },

  // Get timeline (all records sorted by date)
  getTimeline: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const sorted = [...MOCK_RECORDS].sort((a, b) => new Date(b.date) - new Date(a.date));
    return { success: true, data: sorted };
  },

  // Get single record
  getById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const record = MOCK_RECORDS.find(r => r.id === id);
    return { success: true, data: record };
  },

  // Update record metadata
  update: async (id, data) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'Record updated' };
  },

  // Delete record
  delete: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'Record deleted' };
  },
};