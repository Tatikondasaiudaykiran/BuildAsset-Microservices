package com.buildasset.rental.service;

import java.time.temporal.ChronoUnit;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.buildasset.rental.entity.Rental;
import com.buildasset.rental.repository.RentalRepository;

@Service
public class RentalService {

    private final RentalRepository repository;
    private final RestTemplate restTemplate;

    public RentalService(RentalRepository repository, RestTemplate restTemplate) {
        this.repository = repository;
        this.restTemplate = restTemplate;
    }

    public List<Rental> getAllRentals() {
        return repository.findAll();
    }

    public Rental getRentalById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Rental addRental(Rental rental) {

        // Calculate rental duration
        long duration = ChronoUnit.DAYS.between(
                rental.getStartDate(),
                rental.getEndDate()
        );

        rental.setDuration(duration);

        // Get equipment from Equipment Service
        String url = "http://equipment-service/equipment/"
                + rental.getEquipmentId();

        String equipment = restTemplate.getForObject(url, String.class);

        System.out.println("Equipment Service Response: " + equipment);
        System.out.println("Rental Duration: " + duration + " days");

        return repository.save(rental);
    }

    public Rental updateRental(Long id, Rental rental) {

        Rental existingRental = repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Rental not found with id: " + id));

        existingRental.setContractorId(rental.getContractorId());
        existingRental.setEquipmentId(rental.getEquipmentId());
        existingRental.setStartDate(rental.getStartDate());
        existingRental.setEndDate(rental.getEndDate());
        existingRental.setDuration(rental.getDuration());
        existingRental.setStatus(rental.getStatus());

        return repository.save(existingRental);
    }

    public void deleteRental(Long id) {
        repository.deleteById(id);
    }
}