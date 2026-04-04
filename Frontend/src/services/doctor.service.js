import { MOCK_PATIENTS, MOCK_RECORDS } from '../mockData';

export const doctorService = {
  // Get all patients who shared records with this doctor
  getPatients: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, data: MOCK_PATIENTS };
  },

  // Get all shared record links
  getSharedRecords: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const shared = MOCK_RECORDS.filter(r => r.shared);
    return { success: true, data: shared };
  },
};