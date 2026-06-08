package com.example.HospitalManagement.Model;

import java.time.LocalDateTime;

import org.hibernate.sql.Update;

public class AppointmentRequest {
    private LocalDateTime appointmentDate;
    private String reason;
    private String status;
    private Long doctorId;
    private Long patientId;

    // Getters and setters
    public LocalDateTime getAppointmentDate() { return appointmentDate; }
    public void setAppointmentDate(LocalDateTime appointmentDate) { this.appointmentDate = appointmentDate; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Long getDoctorId() { return doctorId; }
    public void setDoctorId(Long doctorId) { this.doctorId = doctorId; }

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }
}
