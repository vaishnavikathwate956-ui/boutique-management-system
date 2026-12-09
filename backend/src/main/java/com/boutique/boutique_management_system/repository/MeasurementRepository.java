
package com.boutique.boutique_management_system.repository;

import com.boutique.boutique_management_system.entity.Measurement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MeasurementRepository extends JpaRepository<Measurement, Long> {

    // Get measurements of a particular customer
    Optional<Measurement> findByCustomerId(Long customerId);

    // Get all customer measurements, newest record first
    List<Measurement> findAllByOrderByIdDesc();
}
