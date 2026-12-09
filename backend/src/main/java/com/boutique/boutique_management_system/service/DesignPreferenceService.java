
package com.boutique.boutique_management_system.service;

import com.boutique.boutique_management_system.entity.DesignPreference;
import com.boutique.boutique_management_system.repository.DesignPreferenceRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class DesignPreferenceService {

    private final DesignPreferenceRepository repository;

    public DesignPreferenceService(DesignPreferenceRepository repository) {
        this.repository = repository;
    }

    public Optional<DesignPreference> getPreferences(Long customerId) {
        return repository.findByCustomerId(customerId);
    }

    public DesignPreference savePreferences(
            Long customerId,
            DesignPreference updatedPreference) {

        DesignPreference preference = repository
                .findByCustomerId(customerId)
                .orElseGet(DesignPreference::new);

        preference.setCustomerId(customerId);
        preference.setOutfit(updatedPreference.getOutfit());
        preference.setNeckline(updatedPreference.getNeckline());
        preference.setSleeves(updatedPreference.getSleeves());
        preference.setFabric(updatedPreference.getFabric());
        preference.setColor(updatedPreference.getColor());
        preference.setFit(updatedPreference.getFit());
        preference.setInstructions(updatedPreference.getInstructions());
        preference.setReferenceImage(updatedPreference.getReferenceImage());
        preference.setReferenceImageName(
                updatedPreference.getReferenceImageName()
        );

        return repository.save(preference);
    }
}
