# Hospital Management System

A comprehensive web-based Hospital Management System built with React.js for managing patients, doctors, appointments, and hospital operations.

## Features

### 🔐 Authentication & Authorization
- User registration and login
- Role-based access control (Admin, Doctor, Patient, Nurse)
- Secure session management

### 👥 Patient Management
- Patient registration with detailed medical information
- Patient records management
- Medical history tracking
- Blood group and allergy information
- Emergency contact management
- Patient status tracking (Active, Inactive, Discharged)

### 👨‍⚕️ Doctor Management
- Doctor profiles with specialization and department
- Qualification and experience tracking
- Working hours and availability management
- Consultation fee management
- License number tracking

### 📅 Appointment System
- Book, edit, and cancel appointments
- Department-wise doctor filtering
- Appointment status tracking (Scheduled, Completed, Cancelled)
- Appointment history
- Role-based appointment management

### 📊 Dashboard & Analytics
- Real-time statistics overview
- Recent patients and appointments
- Department-wise overview
- Quick actions for common tasks
- Personalized dashboard based on user role

### 🎨 User Interface
- Clean and modern design
- Responsive layout for all devices
- Intuitive navigation
- Color-coded status badges
- Easy-to-use forms

## Technology Stack

- **Frontend:** React.js
- **Routing:** React Router DOM
- **Storage:** Local Storage (can be easily upgraded to backend API)
- **Styling:** Custom CSS
- **Icons:** Emoji-based icons

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hospitalmanagementfrontendfolder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### For Administrators
- Manage all patients, doctors, and appointments
- Add new doctors and staff
- View comprehensive statistics
- Access all system features

### For Doctors
- View assigned appointments
- Manage patient records
- Update appointment statuses
- View patient medical history

### For Patients
- Book appointments with doctors
- View appointment history
- Update personal information

### For Nurses
- Assist with patient management
- View appointments
- Update patient records

## Project Structure

```
hospitalmanagementfrontendfolder/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Auth.css
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.js
│   │   │   └── Dashboard.css
│   │   ├── Patients/
│   │   │   ├── PatientList.js
│   │   │   ├── PatientForm.js
│   │   │   ├── PatientDetails.js
│   │   │   └── Patients.css
│   │   ├── Doctors/
│   │   │   ├── DoctorList.js
│   │   │   ├── DoctorForm.js
│   │   │   └── Doctors.css
│   │   ├── Appointments/
│   │   │   ├── AppointmentList.js
│   │   │   ├── AppointmentForm.js
│   │   │   └── Appointments.css
│   │   └── Layout/
│   │       ├── Layout.js
│   │       └── Layout.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Key Features Explained

### Patient Management
- Complete patient registration with personal and medical details
- Search and filter patients by various criteria
- Detailed patient profiles with appointment history
- Track patient status and medical conditions

### Doctor Management
- Comprehensive doctor profiles with specializations
- Department-wise organization
- Working schedule management
- Availability tracking

### Appointment System
- Easy appointment booking process
- Department and doctor selection
- Date and time scheduling
- Appointment status management
- Role-based appointment views

### Dashboard
- Personalized dashboard for each role
- Real-time statistics
- Quick access to common actions
- Recent activity tracking

## Future Enhancements

- Backend API integration
- Real-time notifications
- Video consultation feature
- Prescription management
- Billing and payment system
- Report generation
- Medical test tracking
- Pharmacy integration
- Email notifications
- Advanced analytics and charts

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, please email support@hospital-management.com or open an issue in the repository.
