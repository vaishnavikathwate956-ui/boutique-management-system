
package com.boutique.boutique_management_system.repository;

import com.boutique.boutique_management_system.entity.Tailor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TailorRepository extends JpaRepository<Tailor, Long> {

    List<Tailor> findByAvailability(String availability);

    Optional<Tailor> findByEmail(String email);
}
