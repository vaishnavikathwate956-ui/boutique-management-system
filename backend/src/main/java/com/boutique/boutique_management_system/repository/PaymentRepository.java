
package com.boutique.boutique_management_system.repository;

import com.boutique.boutique_management_system.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByCustomerIdOrderByDateDesc(Long customerId);
}

