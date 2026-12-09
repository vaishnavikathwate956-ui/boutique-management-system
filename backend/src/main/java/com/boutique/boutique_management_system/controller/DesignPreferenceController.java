
package com.boutique.boutique_management_system.controller;

import com.boutique.boutique_management_system.entity.DesignPreference;
import com.boutique.boutique_management_system.repository.DesignPreferenceRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/design-preferences")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://stitch-and-style-deployment.vercel.app",
    "https://stitch-and-style-deployment-44kc7jqx2.vercel.app"
})
public class DesignPreferenceController {

    private final DesignPreferenceRepository preferenceRepository;

    public DesignPreferenceController(
            DesignPreferenceRepository preferenceRepository) {
        this.preferenceRepository = preferenceRepository;
    }

    public record DesignPreferenceRequest(
            String outfit,
            String neckline,
            String sleeves,
            String fabric,
            String color,
            String fit,
            String instructions,
            String referenceImage,
            String referenceImageName
    ) {}

    // Get saved preferences for a customer
    @GetMapping("/{customerId}")
    public ResponseEntity<DesignPreference> getPreferences(
            @PathVariable Long customerId) {

        return preferenceRepository.findByCustomerId(customerId)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Save or update customer preferences
    @PostMapping("/{customerId}")
    public ResponseEntity<DesignPreference> savePreferences(
            @PathVariable Long customerId,
            @RequestBody DesignPreferenceRequest request) {

        DesignPreference preference = preferenceRepository
                .findByCustomerId(customerId)
                .orElseGet(DesignPreference::new);

        preference.setCustomerId(customerId);
        preference.setOutfit(request.outfit());
        preference.setNeckline(request.neckline());
        preference.setSleeves(request.sleeves());
        preference.setFabric(request.fabric());
        preference.setColor(request.color());
        preference.setFit(request.fit());
        preference.setInstructions(request.instructions());
        preference.setReferenceImage(request.referenceImage());
        preference.setReferenceImageName(request.referenceImageName());

        DesignPreference saved =
                preferenceRepository.save(preference);

        return ResponseEntity.ok(saved);
    }
}
