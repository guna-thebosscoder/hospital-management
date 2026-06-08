package com.example.HospitalManagement.Model;

import java.time.LocalDateTime;

public class AppointmentSummaryDTO {
    Long id;
    LocalDateTime appointmentDate;
    String reason;
    String status;
    String doctorFirstName;
    String patientFirstName;

    // Constructor
    public AppointmentSummaryDTO(Long id, LocalDateTime appointmentDate, String reason, String status, String doctorFirstName, String patientFirstName) {
        this.id = id;
        this.appointmentDate = appointmentDate;
        this.reason = reason;
        this.status = status;
        this.doctorFirstName = doctorFirstName;
        this.patientFirstName = patientFirstName;
    }

    // Getters
    public Long getId() { return id; }
    public LocalDateTime getAppointmentDate() { return appointmentDate; }
    public String getReason() { return reason; }
    public String getStatus() { return status; }
    public String getDoctorFirstName() { return doctorFirstName; }
    public String getPatientFirstName() { return patientFirstName; }
    
}
