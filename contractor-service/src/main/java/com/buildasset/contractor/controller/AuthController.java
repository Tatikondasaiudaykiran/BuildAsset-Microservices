package com.buildasset.contractor.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.buildasset.contractor.entity.Contractor;
import com.buildasset.contractor.service.ContractorService;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final ContractorService contractorService;

    public AuthController(ContractorService contractorService) {
        this.contractorService = contractorService;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(
            @RequestBody Contractor contractor) {

        Contractor savedContractor =
                contractorService.signup(contractor);

        return ResponseEntity.ok(savedContractor);
    }

    @PostMapping("/signin")
    public ResponseEntity<?> signin(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");
        String password = request.get("password");

        String token =
                contractorService.signin(email, password);

        return ResponseEntity.ok(
                Map.of("token", token)
        );
    }
}