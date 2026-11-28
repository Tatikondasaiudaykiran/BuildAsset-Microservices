
package com.buildasset.dispatch.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.server.ResponseStatusException;

import com.buildasset.dispatch.entity.Dispatch;
import com.buildasset.dispatch.repository.DispatchRepository;

@Service
public class DispatchService {

    private final DispatchRepository repository;
    private final RestTemplate restTemplate;

    public DispatchService(DispatchRepository repository, RestTemplate restTemplate) {
        this.repository = repository;
        this.restTemplate = restTemplate;
    }

    // Get all dispatches
    public List<Dispatch> getAllDispatches() {
        return repository.findAll();
    }

    // Get dispatch by ID
    public Dispatch getDispatchById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Add dispatch with Rental and Equipment validation
    public Dispatch addDispatch(Dispatch dispatch) {

        // Check Rental Service
        String rentalUrl = "http://rental-service/rentals/"
                + dispatch.getRentalId();

        try {
            String rental = restTemplate.getForObject(
                    rentalUrl, String.class);

            if (rental == null) {
                throw new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Rental not found");
            }

            System.out.println("Rental Service Response: " + rental);

        } catch (HttpClientErrorException.NotFound ex) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Rental ID not found");
        } catch (RestClientException ex) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Rental Service unavailable");
        }

        // Check Equipment Service
        String equipmentUrl = "http://equipment-service/equipment/"
                + dispatch.getEquipmentId();

        try {
            String equipment = restTemplate.getForObject(
                    equipmentUrl, String.class);

            if (equipment == null) {
                throw new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Equipment not found");
            }

            System.out.println("Equipment Service Response: " + equipment);

        } catch (HttpClientErrorException.NotFound ex) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Equipment ID not found");
        } catch (RestClientException ex) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Equipment Service unavailable");
        }

        // Save dispatch only if both records exist
        return repository.save(dispatch);
    }

    // Update dispatch
    public Dispatch updateDispatch(Long id, Dispatch dispatch) {

        Dispatch existing = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Dispatch not found with id: " + id));

        existing.setRentalId(dispatch.getRentalId());
        existing.setEquipmentId(dispatch.getEquipmentId());
        existing.setSourceLocation(dispatch.getSourceLocation());
        existing.setDestinationLocation(dispatch.getDestinationLocation());
        existing.setDispatchDate(dispatch.getDispatchDate());
        existing.setStatus(dispatch.getStatus());

        return repository.save(existing);
    }

    // Delete dispatch
    public void deleteDispatch(Long id) {
        repository.deleteById(id);
    }
}
