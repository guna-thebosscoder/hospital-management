package com.example.HospitalManagement.Repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.HospitalManagement.Model.Doctor;


@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    Optional<Doctor> findByEmail(String email);

    @Query("SELECT d FROM Doctor d WHERE LOWER(d.firstName) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
       "OR LOWER(d.lastName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Doctor> searchDoctorsByName(@Param("keyword") String keyword);
}
