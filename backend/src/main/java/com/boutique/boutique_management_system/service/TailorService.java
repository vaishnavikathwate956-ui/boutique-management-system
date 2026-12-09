
package com.boutique.boutique_management_system.service;

import com.boutique.boutique_management_system.entity.Tailor;
import com.boutique.boutique_management_system.repository.TailorRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TailorService {

    private final TailorRepository tailorRepository;

    public TailorService(TailorRepository tailorRepository) {
        this.tailorRepository = tailorRepository;
    }

    // Get all tailors
    public List<Tailor> getAllTailors() {
        return tailorRepository.findAll();
    }

    // Get available tailors
    public List<Tailor> getAvailableTailors() {
        return tailorRepository.findByAvailability("Available");
    }

    // Add or update tailor
    public Tailor saveTailor(Tailor tailor) {
        return tailorRepository.save(tailor);
    }

    // Delete tailor
    public void deleteTailor(Long id) {
        tailorRepository.deleteById(id);
    }
}
