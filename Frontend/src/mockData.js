// Mock data for standalone frontend deployment
export const MOCK_USERS = {
  patient: {
    id: 'patient_001',
    name: 'John Doe',
    email: 'patient@healthledger.com',
    password: 'password123',
    role: 'patient',
    phone: '+1-555-0123',
    dateOfBirth: '1990-05-15',
    gender: 'Male',
    bloodType: 'O+',
    lastUpdated: new Date().toISOString(),
  },
  doctor: {
    id: 'doctor_001',
    name: 'Dr. Sarah Smith',
    email: 'doctor@healthledger.com',
    password: 'password123',
    role: 'doctor',
    phone: '+1-555-0456',
    specialization: 'Cardiology',
    licenseNumber: 'LIC-001234',
    availableSlots: ['09:00', '10:00', '14:00', '15:00'],
    lastUpdated: new Date().toISOString(),
  },
  admin: {
    id: 'admin_001',
    name: 'Admin User',
    email: 'admin@healthledger.com',
    password: 'password123',
    role: 'admin',
    permissions: ['manage_users', 'view_logs', 'system_settings'],
    lastUpdated: new Date().toISOString(),
  },
};

export const MOCK_APPOINTMENTS = [
  {
    id: 'apt_001',
    patientId: 'patient_001',
    doctorId: 'doctor_001',
    patientName: 'John Doe',
    doctorName: 'Dr. Sarah Smith',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '10:00',
    status: 'confirmed',
    reason: 'Regular Checkup',
    notes: 'Patient reports occasional chest discomfort',
  },
  {
    id: 'apt_002',
    patientId: 'patient_001',
    doctorId: 'doctor_001',
    patientName: 'John Doe',
    doctorName: 'Dr. Sarah Smith',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '14:00',
    status: 'pending',
    reason: 'Follow-up',
  },
];

export const MOCK_RECORDS = [
  {
    id: 'rec_001',
    patientId: 'patient_001',
    doctorId: 'doctor_001',
    doctorName: 'Dr. Sarah Smith',
    title: 'Cardiac Examination Report',
    date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    type: 'Examination',
    findings: 'All vital signs normal. EKG shows normal sinus rhythm.',
    recommendations: 'Continue current lifestyle. Follow-up in 3 months.',
    shared: false,
  },
  {
    id: 'rec_002',
    patientId: 'patient_001',
    doctorId: 'doctor_001',
    doctorName: 'Dr. Sarah Smith',
    title: 'Blood Test Results',
    date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    type: 'Lab Report',
    findings: 'Cholesterol: 180 mg/dL (Normal), Glucose: 95 mg/dL (Normal)',
    recommendations: 'Maintain healthy diet and exercise routine.',
    shared: true,
  },
];

export const MOCK_PATIENTS = [
  {
    id: 'patient_001',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1-555-0123',
    lastVisit: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'Active',
    recordsCount: 5,
  },
  {
    id: 'patient_002',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1-555-0789',
    lastVisit: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'Active',
    recordsCount: 3,
  },
  {
    id: 'patient_003',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1-555-4567',
    lastVisit: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'Inactive',
    recordsCount: 8,
  },
];

export const MOCK_AUDIT_LOGS = [
  {
    id: 'log_001',
    userId: 'patient_001',
    userName: 'John Doe',
    action: 'Viewed Medical Record',
    resource: 'Record: rec_001',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log_002',
    userId: 'doctor_001',
    userName: 'Dr. Sarah Smith',
    action: 'Created Appointment',
    resource: 'Appointment: apt_001',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log_003',
    userId: 'patient_001',
    userName: 'John Doe',
    action: 'Shared Record',
    resource: 'Record: rec_002',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'notif_001',
    userId: 'patient_001',
    type: 'appointment',
    title: 'Appointment Confirmed',
    message: 'Your appointment with Dr. Sarah Smith is confirmed for tomorrow at 10:00 AM',
    read: false,
    date: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'notif_002',
    userId: 'patient_001',
    type: 'record',
    title: 'New Medical Record',
    message: 'Dr. Sarah Smith has uploaded a new medical record',
    read: true,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const MOCK_DASHBOARD_STATS = {
  patient: {
    totalRecords: 12,
    upcomingAppointments: 2,
    sharedRecords: 3,
    totalDoctors: 2,
  },
  doctor: {
    totalPatients: 25,
    todayAppointments: 5,
    pendingRecords: 8,
    sharedRecords: 15,
  },
  admin: {
    totalUsers: 156,
    activeUsers: 142,
    totalRecords: 3840,
    systemHealth: 'Excellent',
  },
};
