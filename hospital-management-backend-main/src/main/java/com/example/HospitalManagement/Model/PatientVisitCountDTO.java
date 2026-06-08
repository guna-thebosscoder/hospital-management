package com.example.HospitalManagement.Model;

public class PatientVisitCountDTO {
    private Long patientId;
    private String patientName;
    private Long visitCount;

    public PatientVisitCountDTO(Long patientId, String patientName, Long visitCount) {
        this.patientId = patientId;
        this.patientName = patientName;
        this.visitCount = visitCount;
    }

    public Long getPatientId() {
        return patientId;
    }

    public String getPatientName() {
        return patientName;
    }

    public Long getVisitCount() {
        return visitCount;
    }
}
