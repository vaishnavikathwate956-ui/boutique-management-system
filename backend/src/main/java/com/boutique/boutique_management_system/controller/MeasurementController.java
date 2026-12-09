
package com.boutique.boutique_management_system.controller;

import com.boutique.boutique_management_system.entity.Measurement;
import com.boutique.boutique_management_system.service.MeasurementService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/measurements")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://stitch-and-style-deployment.vercel.app",
    "https://stitch-and-style-deployment-44kc7jqx2.vercel.app"
})
public class MeasurementController {

    private final MeasurementService measurementService;

    public MeasurementController(MeasurementService measurementService) {
        this.measurementService = measurementService;
    }

    // Get measurements of a particular customer
    @GetMapping("/{customerId}")
    public ResponseEntity<Measurement> getMeasurements(
            @PathVariable Long customerId) {

        return measurementService.getMeasurements(customerId)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Save or update customer measurements
    @PutMapping("/{customerId}")
    public ResponseEntity<Measurement> saveMeasurements(
            @PathVariable Long customerId,
            @RequestBody Measurement measurement) {

        return ResponseEntity.ok(
                measurementService.saveMeasurements(customerId, measurement)
        );
    }

    // Get all customer measurements for Admin
    @GetMapping
    public ResponseEntity<List<MeasurementService.AdminMeasurementResponse>>
            getAllMeasurements() {

        return ResponseEntity.ok(
                measurementService.getAllMeasurements()
        );
    }
}
