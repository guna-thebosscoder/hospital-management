package com.example.HospitalManagement.Repo;

import java.util.List;

import org.springframework.boot.autoconfigure.data.web.SpringDataWebProperties.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.HospitalManagement.Model.Appointment;
import com.example.HospitalManagement.Model.AppointmentSummaryDTO;
import com.example.HospitalManagement.Model.PatientVisitCountDTO;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByDoctorId(Long doctorId);
    List<Appointment> findByPatientId(Long patientId);



    @Query("SELECT COUNT(a) FROM Appointment a WHERE a.doctor.id = :doctorId")
    long countByDoctorId(@Param("doctorId") Long doctorId);

    // List<AppointmentSummaryDTO> findTop2ByOrderByAppointmentDateDesc();



     @Query("SELECT new com.example.HospitalManagement.Model.AppointmentSummaryDTO(" +
        "a.id, a.appointmentDate, a.reason, a.status, a.doctor.firstName, a.patient.firstName) " +
        "FROM Appointment a ORDER BY a.appointmentDate DESC")
    List<AppointmentSummaryDTO> findRecentAppointmentSummaries(PageRequest pageable);


    @Query("SELECT new com.example.HospitalManagement.Model.PatientVisitCountDTO(" +
       "a.patient.id, a.patient.firstName, COUNT(a)) " +
       "FROM Appointment a " +
       "WHERE a.doctor.id = :doctorId " +
       "GROUP BY a.patient.id, a.patient.firstName " +
       "ORDER BY COUNT(a) DESC")
    List<PatientVisitCountDTO> findPatientVisitCountsByDoctor(@Param("doctorId") Long doctorId);


}



