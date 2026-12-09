
package com.boutique.boutique_management_system.controller;

import com.boutique.boutique_management_system.entity.Tailor;
import com.boutique.boutique_management_system.repository.TailorRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/tailors")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://stitch-and-style-deployment.vercel.app",
    "https://stitch-and-style-deployment-44kc7jqx2.vercel.app"
})
public class TailorController {

    private final TailorRepository tailorRepository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public TailorController(TailorRepository tailorRepository) {
        this.tailorRepository = tailorRepository;
    }

    public record TailorLoginRequest(
            String email,
            String password
    ) {}

    public record TailorLoginResponse(
            Long id,
            String name,
            String email,
            String specialization
    ) {}

    @PostMapping("/login")
    public ResponseEntity<?> loginTailor(
            @RequestBody TailorLoginRequest request) {

        if (request.email() == null || request.password() == null) {
            return ResponseEntity.badRequest()
                    .body("Email and password are required.");
        }

        Optional<Tailor> optionalTailor =
                tailorRepository.findByEmail(
                        request.email().trim().toLowerCase()
                );

        if (optionalTailor.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password.");
        }

        Tailor tailor = optionalTailor.get();

        if (tailor.getPassword() == null ||
                !passwordEncoder.matches(
                        request.password(),
                        tailor.getPassword()
                )) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password.");
        }

        return ResponseEntity.ok(
                new TailorLoginResponse(
                        tailor.getId(),
                        tailor.getName(),
                        tailor.getEmail(),
                        tailor.getSpecialization()
                )
        );
    }
}
