package com.example.HospitalManagement.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.HospitalManagement.Model.Doctor;
import com.example.HospitalManagement.Model.Patient;
import com.example.HospitalManagement.Repo.DoctorRepository;

@Service
public class DoctorService {
    
    @Autowired
    private DoctorRepository doctorRepository;

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();

    }
    public List<Doctor> searchDoctorsByName(String keyword) {
        return doctorRepository.searchDoctorsByName(keyword);
    }


    public Optional<Doctor> getDoctorById(Long id) {
        return doctorRepository.findById(id);
    }
    public Doctor saveDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }
}
