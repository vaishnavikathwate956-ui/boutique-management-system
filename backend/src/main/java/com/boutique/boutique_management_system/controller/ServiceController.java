
package com.boutique.boutique_management_system.controller;

import com.boutique.boutique_management_system.entity.Service;
import com.boutique.boutique_management_system.repository.ServiceRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://stitch-and-style-deployment.vercel.app",
    "https://stitch-and-style-deployment-44kc7jqx2.vercel.app"
})
public class ServiceController {

    private final ServiceRepository serviceRepository;

    public ServiceController(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    public record ServiceRequest(
        String serviceName,
        String category,
        BigDecimal price,
        String description,
        String image
    ) {}

    public record ServiceResponse(
        Long id,
        String title,
        String description,
        String image,
        String serviceName,
        String category,
        BigDecimal price
    ) {}

    private ServiceResponse toResponse(Service service) {
        return new ServiceResponse(
            service.getId(),
            service.getServiceName(),
            service.getDescription(),
            service.getImage(),
            service.getServiceName(),
            service.getCategory(),
            service.getPrice()
        );
    }

    // Get all services
    @GetMapping
    public List<ServiceResponse> getAllServices() {
        return serviceRepository.findAll()
            .stream()
            .map(this::toResponse)
            .toList();
    }

    // Add a new service
    @PostMapping
    public ResponseEntity<?> addService(
            @RequestBody ServiceRequest request) {

        if (request.serviceName() == null ||
                request.serviceName().isBlank() ||
                request.category() == null ||
                request.category().isBlank() ||
                request.price() == null ||
                request.price().compareTo(BigDecimal.ZERO) <= 0) {

            return ResponseEntity.badRequest()
                .body("Please provide a service name, category and valid price.");
        }

        Service service = new Service();

        service.setServiceName(request.serviceName().trim());
        service.setCategory(request.category().trim());
        service.setPrice(request.price());
        service.setDescription(request.description());
        service.setImage(request.image());

        Service savedService = serviceRepository.save(service);

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(toResponse(savedService));
    }

    // Update an existing service
    @PutMapping("/{id}")
    public ResponseEntity<?> updateService(
            @PathVariable Long id,
            @RequestBody ServiceRequest request) {

        return serviceRepository.findById(id)
            .map(service -> {

                if (request.serviceName() == null ||
                        request.serviceName().isBlank() ||
                        request.category() == null ||
                        request.category().isBlank() ||
                        request.price() == null ||
                        request.price().compareTo(BigDecimal.ZERO) <= 0) {

                    return ResponseEntity.badRequest()
                        .body("Please provide a service name, category and valid price.");
                }

                service.setServiceName(request.serviceName().trim());
                service.setCategory(request.category().trim());
                service.setPrice(request.price());
                service.setDescription(request.description());
                service.setImage(request.image());

                Service updatedService = serviceRepository.save(service);

                return ResponseEntity.ok(toResponse(updatedService));
            })
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Delete a service
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteService(@PathVariable Long id) {

        if (!serviceRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        serviceRepository.deleteById(id);

        return ResponseEntity.ok("Service deleted successfully.");
    }
}
