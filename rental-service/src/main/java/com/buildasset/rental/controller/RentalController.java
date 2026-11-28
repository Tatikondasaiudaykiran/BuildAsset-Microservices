package com.buildasset.rental.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.buildasset.rental.entity.Rental;
import com.buildasset.rental.service.RentalService;

@RestController
@RequestMapping("/rentals")
public class RentalController {

    private final RentalService service;

    public RentalController(RentalService service) {
        this.service = service;
    }

    @GetMapping
    public List<Rental> getAllRentals() {
        return service.getAllRentals();
    }

    @GetMapping("/{id}")
    public Rental getRentalById(@PathVariable("id") Long id) {
        return service.getRentalById(id);
    }

    @PostMapping
    public Rental addRental(@RequestBody Rental rental) {
        return service.addRental(rental);
    }

    @PutMapping("/{id}")
    public Rental updateRental(@PathVariable("id") Long id,
                               @RequestBody Rental rental) {
        return service.updateRental(id, rental);
    }

    @DeleteMapping("/{id}")
    public void deleteRental(@PathVariable("id") Long id) {
        service.deleteRental(id);
    }
}