package com.example.HospitalManagement.Utils;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.HospitalManagement.Model.Patient;
import com.example.HospitalManagement.Repo.PatientRepository;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Check if patients already exist
        if (patientRepository.count() == 0) {
            // Create 3 sample patients
            Patient patient1 = new Patient();
            patient1.setFirstName("John");
            patient1.setLastName("Doe");
            patient1.setEmail("john.doe@email.com");
            patient1.setPhoneNumber("+1-555-0123");
            patient1.setAddress("123 Main Street, New York, NY 10001");
            patient1.setAge(35);
            patient1.setGender("Male");
            patient1.setMedicalHistory("Hypertension, Regular checkups");
            patient1.setStatus("ACTIVE");
            
            Patient patient2 = new Patient();
            patient2.setFirstName("Jane");
            patient2.setLastName("Smith");
            patient2.setEmail("jane.smith@email.com");
            patient2.setPhoneNumber("+1-555-0456");
            patient2.setAddress("456 Oak Avenue, Los Angeles, CA 90210");
            patient2.setAge(28);
            patient2.setGender("Female");
            patient2.setMedicalHistory("Diabetes Type 2, Annual monitoring");
            patient2.setStatus("ACTIVE");
            
            Patient patient3 = new Patient();
            patient3.setFirstName("Michael");
            patient3.setLastName("Johnson");
            patient3.setEmail("michael.johnson@email.com");
            patient3.setPhoneNumber("+1-555-0789");
            patient3.setAddress("789 Pine Road, Chicago, IL 60601");
            patient3.setAge(42);
            patient3.setGender("Male");
            patient3.setMedicalHistory("Previous surgery, Recovery complete");
            patient3.setStatus("DISCHARGED");
            
            // Save patients to database
            patientRepository.save(patient1);
            patientRepository.save(patient2);
            patientRepository.save(patient3);
            
            System.out.println("✅ Sample patient data initialized successfully!");
            System.out.println("📊 Total patients in database: " + patientRepository.count());
        } else {
            System.out.println("📊 Patient data already exists. Total patients: " + patientRepository.count());
        }
    }
}