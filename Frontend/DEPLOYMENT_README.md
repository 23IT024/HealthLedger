# HealthLedger Frontend - Standalone Demo

This is a standalone frontend version of HealthLedger with **no backend requirements**. It uses mock data to simulate all API responses.

## Features

✅ **No Backend Needed** - All API calls return mock data  
✅ **Auto Login** - Automatically logs in on page load with demo user  
✅ **Full Navigation** - All pages and buttons are clickable  
✅ **Three User Roles** - Patient, Doctor, and Admin workflows  
✅ **Demo Data** - Realistic appointment, record, and notification data

## Local Development

### Prerequisites

- Node.js 16+
- npm or yarn

### Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open in browser: `http://localhost:5173`

## Vercel Deployment

### Quick Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/JaiPrakashPS/HealthLedger&rootDirectory=Frontend)

### Manual Deployment

1. **Connect Vercel to your GitHub repo:**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Build Settings:**
   - Root Directory: `Frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Deploy:**
   - Click "Deploy"
   - Your app will be live in ~2 minutes

## Demo Logins

### Patient Account

- **Email:** patient@healthledger.com
- **Password:** password123
- **Access:** Patient dashboard with appointments and records

### Doctor Account

- **Email:** doctor@healthledger.com
- **Password:** password123
- **Access:** Doctor dashboard with patients and records

### Admin Account

- **Email:** admin@healthledger.com
- **Password:** password123
- **Access:** Admin dashboard with system monitoring

## Available Pages

### Patient

- Dashboard (view stats, upcoming appointments)
- My Records (view medical records)
- Timeline (chronological view of all records)
- Appointments (schedule, view, reschedule)
- Share Records (share with doctors)
- Profile (edit personal info)

### Doctor

- Dashboard (patient overview, stats)
- Patients (view all patients)
- Patient Records (view shared records)
- Appointments (schedule, manage)
- Profile (edit doctor info)

### Admin

- Dashboard (system stats)
- Users (manage all users)
- Audit Logs (view all system activities)
- System Settings (system configuration)

## Project Structure

```
Frontend/
├── src/
│   ├── components/          # Reusable UI components
│   ├── context/             # React Context (Auth)
│   ├── mockData.js          # Mock data for all services
│   ├── pages/               # Page components (Patient, Doctor, Admin)
│   ├── services/            # API services (now return mock data)
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/                  # Static files
├── vercel.json              # Vercel deployment config
├── package.json
└── vite.config.js
```

## Customization

### Change Default Login User

Edit `src/context/AuthContext.jsx`, line ~16:

```javascript
// Change from MOCK_USERS.patient to MOCK_USERS.doctor or MOCK_USERS.admin
const mockUser = MOCK_USERS.patient;
```

### Add More Mock Data

Edit `src/mockData.js` to add more appointments, records, patients, etc.

### Modify Mock API Responses

Edit any file in `src/services/` to change mock API responses (e.g., `appointment.service.js`)

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Environment Variables

No environment variables are required for this standalone version. The `.env` file is not needed.

## Notes

- This is a **demo/showcase version** for UI/UX testing
- All data is simulated and won't persist after refresh
- Backend integration can be added by modifying the services in `src/services/`
- For production with a real backend, restore API calls and authentication

## Support

For issues or questions, please create an issue on GitHub or contact the development team.

---

**Made for HealthLedger Demo** 🏥
