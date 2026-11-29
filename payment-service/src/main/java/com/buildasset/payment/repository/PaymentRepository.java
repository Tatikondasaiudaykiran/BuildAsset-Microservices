
package com.buildasset.payment.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.buildasset.payment.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByRentalId(Long rentalId);

    List<Payment> findByContractorId(Long contractorId);
}
