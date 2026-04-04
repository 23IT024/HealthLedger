import { MOCK_APPOINTMENTS } from '../mockData';

export const appointmentService = {
  // Book appointment (patient)
  create: async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data: { appointment: data } };
  },

  // Get patient's appointments
  getAll: async (params = {}) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, data: MOCK_APPOINTMENTS };
  },

  // Get doctor's appointments
  getDoctorAppointments: async (params = {}) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, data: MOCK_APPOINTMENTS };
  },

  // Cancel appointment (patient)
  cancel: async (id, reason) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'Appointment cancelled' };
  },

  // Complete appointment (doctor)
  complete: async (id, completedNotes) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'Appointment completed' };
  },

  // Reschedule appointment
  reschedule: async (id, newDate, newTime) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'Appointment rescheduled' };
  },
};