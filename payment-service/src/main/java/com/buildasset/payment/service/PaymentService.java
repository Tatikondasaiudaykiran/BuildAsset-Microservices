
package com.buildasset.payment.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.buildasset.payment.entity.Payment;
import com.buildasset.payment.repository.PaymentRepository;

@Service
public class PaymentService {

    private final PaymentRepository repository;

    public PaymentService(PaymentRepository repository) {
        this.repository = repository;
    }

    // Create payment
    public Payment createPayment(Payment payment) {
        payment.setStatus("PENDING");
        payment.setPaymentDate(LocalDateTime.now());

        return repository.save(payment);
    }

    // Get all payments
    public List<Payment> getAllPayments() {
        return repository.findAll();
    }

    // Get payment by ID
    public Payment getPaymentById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Get payments by rental ID
    public List<Payment> getPaymentsByRentalId(Long rentalId) {
        return repository.findByRentalId(rentalId);
    }

    // Get payments by contractor ID
    public List<Payment> getPaymentsByContractorId(Long contractorId) {
        return repository.findByContractorId(contractorId);
    }

    // Update payment status
    public Payment updatePaymentStatus(Long id, String status) {
        Payment payment = getPaymentById(id);

        if (payment != null) {
            payment.setStatus(status);
            return repository.save(payment);
        }

        return null;
    }

    // Delete payment
    public void deletePayment(Long id) {
        repository.deleteById(id);
    }
}
