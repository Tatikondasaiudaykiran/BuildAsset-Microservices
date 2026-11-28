package com.buildasset.contractor.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.buildasset.contractor.entity.Contractor;
import com.buildasset.contractor.service.ContractorService;

@RestController
@RequestMapping("/contractors")
public class ContractorController {

    private final ContractorService service;

    public ContractorController(ContractorService service) {
        this.service = service;
    }

    @GetMapping
    public List<Contractor> getAllContractors() {
        return service.getAllContractors();
    }

    @GetMapping("/{id}")
    public Contractor getContractorById(@PathVariable("id") Long id) {
        return service.getContractorById(id);
    }

    @PostMapping
    public Contractor addContractor(@RequestBody Contractor contractor) {
        return service.addContractor(contractor);
    }

    @PutMapping("/{id}")
    public Contractor updateContractor(@PathVariable("id") Long id,
                                        @RequestBody Contractor contractor) {
        return service.updateContractor(id, contractor);
    }

    @DeleteMapping("/{id}")
    public void deleteContractor(@PathVariable("id") Long id) {
        service.deleteContractor(id);
    }
}