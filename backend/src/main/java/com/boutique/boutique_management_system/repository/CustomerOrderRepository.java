
package com.boutique.boutique_management_system.repository;

import com.boutique.boutique_management_system.entity.CustomerOrder;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CustomerOrderRepository
        extends JpaRepository<CustomerOrder, Long> {

    // Get orders belonging to one customer
    List<CustomerOrder> findByCustomerIdOrderByOrderDateDesc(Long customerId);

    // Get orders assigned to one tailor
    List<CustomerOrder> findByTailorIdOrderByOrderDateDesc(Long tailorId);
}
