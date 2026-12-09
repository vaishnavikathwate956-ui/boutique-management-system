
package com.boutique.boutique_management_system.repository;

import com.boutique.boutique_management_system.entity.DesignPreference;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DesignPreferenceRepository
        extends JpaRepository<DesignPreference, Long> {

    Optional<DesignPreference> findByCustomerId(Long customerId);
}
