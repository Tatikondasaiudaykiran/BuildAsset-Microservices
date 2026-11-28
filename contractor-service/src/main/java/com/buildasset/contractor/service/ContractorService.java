
package com.buildasset.contractor.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.buildasset.contractor.entity.Contractor;
import com.buildasset.contractor.repository.ContractorRepository;
import com.buildasset.contractor.security.JwtService;

@Service
public class ContractorService {

    private final ContractorRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public ContractorService(
            ContractorRepository repository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // SIGNUP
    public Contractor signup(Contractor contractor) {

        if (repository.findByEmail(contractor.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email already registered");
        }

        contractor.setPassword(
                passwordEncoder.encode(contractor.getPassword()));

        return repository.save(contractor);
    }

    // SIGNIN
    public String signin(String email, String password) {

        System.out.println("========== SIGNIN DEBUG ==========");
        System.out.println("Email received: [" + email + "]");

        Contractor contractor = repository.findByEmail(email)
                .orElseThrow(() -> {
                    System.out.println("Email not found in database!");
                    return new IllegalArgumentException(
                            "Invalid email or password");
                });

        System.out.println("Contractor found: " + contractor.getEmail());

        boolean passwordMatches = passwordEncoder.matches(
                password,
                contractor.getPassword());

        System.out.println("Password matches: " + passwordMatches);
        System.out.println("==================================");

        if (!passwordMatches) {
            throw new IllegalArgumentException(
                    "Invalid email or password");
        }

        return jwtService.generateToken(contractor.getEmail());
    }

    // GET ALL CONTRACTORS
    public List<Contractor> getAllContractors() {
        return repository.findAll();
    }

    // GET CONTRACTOR BY ID
    public Contractor getContractorById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Contractor not found"));
    }

    // ADD CONTRACTOR
    public Contractor addContractor(Contractor contractor) {

        if (repository.findByEmail(contractor.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email already registered");
        }

        contractor.setPassword(
                passwordEncoder.encode(contractor.getPassword()));

        return repository.save(contractor);
    }

    // UPDATE CONTRACTOR
    public Contractor updateContractor(Long id, Contractor contractor) {

        Contractor existing = repository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Contractor not found"));

        existing.setName(contractor.getName());

        if (contractor.getEmail() != null
                && !contractor.getEmail().equals(existing.getEmail())) {

            if (repository.findByEmail(contractor.getEmail()).isPresent()) {
                throw new IllegalArgumentException("Email already registered");
            }

            existing.setEmail(contractor.getEmail());
        }

        return repository.save(existing);
    }

    // DELETE CONTRACTOR
    public void deleteContractor(Long id) {

        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Contractor not found");
        }

        repository.deleteById(id);
    }
}
