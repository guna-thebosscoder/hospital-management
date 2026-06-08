package com.example.HospitalManagement.Services;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.example.HospitalManagement.Exceptions.DoctorNotFoundException;
import com.example.HospitalManagement.Exceptions.InvalidAppointmentException;
import com.example.HospitalManagement.Exceptions.PatientNotFoundException;
import com.example.HospitalManagement.Model.Appointment;
import com.example.HospitalManagement.Model.AppointmentRequest;
import com.example.HospitalManagement.Model.AppointmentSummaryDTO;
import com.example.HospitalManagement.Model.Doctor;
import com.example.HospitalManagement.Model.Patient;
import com.example.HospitalManagement.Model.PatientVisitCountDTO;
import com.example.HospitalManagement.Repo.AppointmentRepository;
import com.example.HospitalManagement.Repo.DoctorRepository;
import com.example.HospitalManagement.Repo.PatientRepository;


@Service
public class AppointmentService {
    

    @Autowired
    private final AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private PatientRepository patientRepository;

    public AppointmentService(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    /*public Appointment createAppointment(Appointment appointment) {
         Doctor doctor = doctorRepository.findById(appointment.getDoctor().getId())
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        appointment.setDoctor(doctor);

        Patient patient = patientRepository.findById(appointment.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        appointment.setPatient(patient);
        return appointmentRepository.save(appointment);
    }
*/
    public Appointment createAppointment(AppointmentRequest request) {

    if (request.getAppointmentDate() == null)
        throw new InvalidAppointmentException("Appointment date cannot be null.");

    if (request.getStatus() == null || request.getStatus().isBlank())
        throw new InvalidAppointmentException("Appointment status is required.");

    var doctor = doctorRepository.findById(request.getDoctorId())
            .orElseThrow(() -> new DoctorNotFoundException("Doctor not found with ID: " + request.getDoctorId()));

    var patient = patientRepository.findById(request.getPatientId())
            .orElseThrow(() -> new PatientNotFoundException("Patient not found with ID: " + request.getPatientId()));

    Appointment appointment = new Appointment();
    appointment.setDoctor(doctor);
    appointment.setPatient(patient);
    appointment.setAppointmentDate(request.getAppointmentDate());
    appointment.setReason(request.getReason());
    appointment.setStatus(request.getStatus());

    return appointmentRepository.save(appointment);
}


    public List<Appointment> getAllAppointments() {

        return appointmentRepository.findAll();
    }

    public Optional<Appointment> getAppointmentById(Long id) {

        return appointmentRepository.findById(id);
    }

    public List<Appointment> getAppointmentsByDoctor(Long doctorId) {
        List<Appointment>  appointments= appointmentRepository.findByDoctorId(doctorId);
        return appointments;
    }

    public List<Appointment> getAppointmentsByPatient(Long patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }

    public long getAppointmentCountByDoctor(Long doctorId) {
    // Check that doctor exists
    doctorRepository.findById(doctorId)
        .orElseThrow(() -> new RuntimeException("Doctor not found"));

    // Count appointments
    return appointmentRepository.countByDoctorId(doctorId);
}

    public Map<String, Object> getDoctorAppointmentSummary(Long doctorId) {
    // 1️⃣  Validate doctor
    Doctor doctor = doctorRepository.findById(doctorId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));

    // 2️⃣  Fetch all appointments for this doctor
    List<Appointment> appointments = appointmentRepository.findByDoctorId(doctorId);

    // 3️⃣  Count them
    long count = appointments.size();

    // 4️⃣  Transform appointment list into simplified data
    List<Map<String, Object>> appointmentDetails = appointments.stream().map(a -> {
        Map<String, Object> m = new HashMap<>();
        m.put("id", a.getId());
        m.put("appointmentDate", a.getAppointmentDate());
        m.put("reason", a.getReason());
        m.put("status", a.getStatus());
        m.put("patientName", a.getPatient().getFirstName() + " " + a.getPatient().getLastName());
        return m;
    }).toList();

    // 5️⃣  Combine all data into a response map
    Map<String, Object> response = new HashMap<>();
    response.put("doctorId", doctor.getId());
    response.put("doctorName", doctor.getFirstName() + " " + doctor.getLastName());
    response.put("appointmentCount", count);
    response.put("appointments", appointmentDetails);

    return response;
}



    public List<AppointmentSummaryDTO> getRecentAppointmentSummaries() {
        // return appointmentRepository.findTop2ByOrderByAppointmentDateDesc();
        return appointmentRepository.findRecentAppointmentSummaries(PageRequest.of(2, 2));
    }

    public List<PatientVisitCountDTO> getPatientVisitCountsByDoctor(Long doctorId) {
        return appointmentRepository.findPatientVisitCountsByDoctor(doctorId);
    }



    public Appointment updateAppointment(Long id, Appointment appointment) {
        Appointment existing = appointmentRepository.findById(id).orElseThrow();
        existing.setAppointmentDate(appointment.getAppointmentDate());
        existing.setReason(appointment.getReason());
        existing.setStatus(appointment.getStatus());
        existing.setDoctor(appointment.getDoctor());
        existing.setPatient(appointment.getPatient());
        return appointmentRepository.save(existing);
    }

    public void deleteAppointment(Long id) {
        appointmentRepository.deleteById(id);
    }
}

