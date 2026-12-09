
package com.boutique.boutique_management_system.service;

import com.boutique.boutique_management_system.entity.Measurement;
import com.boutique.boutique_management_system.repository.MeasurementRepository;
import com.boutique.boutique_management_system.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MeasurementService {

    private final MeasurementRepository measurementRepository;
    private final CustomerRepository customerRepository;

    public MeasurementService(
            MeasurementRepository measurementRepository,
            CustomerRepository customerRepository) {

        this.measurementRepository = measurementRepository;
        this.customerRepository = customerRepository;
    }

    // Get measurements of a particular customer
    public Optional<Measurement> getMeasurements(Long customerId) {
        return measurementRepository.findByCustomerId(customerId);
    }

    // Save or update customer measurements
    public Measurement saveMeasurements(
            Long customerId,
            Measurement updatedMeasurement) {

        Measurement measurement = measurementRepository
                .findByCustomerId(customerId)
                .orElseGet(Measurement::new);

        measurement.setCustomerId(customerId);
        measurement.setBust(updatedMeasurement.getBust());
        measurement.setWaist(updatedMeasurement.getWaist());
        measurement.setHip(updatedMeasurement.getHip());
        measurement.setShoulder(updatedMeasurement.getShoulder());
        measurement.setArmhole(updatedMeasurement.getArmhole());
        measurement.setSleeveLength(updatedMeasurement.getSleeveLength());
        measurement.setBlouseLength(updatedMeasurement.getBlouseLength());
        measurement.setKurtiLength(updatedMeasurement.getKurtiLength());
        measurement.setPantLength(updatedMeasurement.getPantLength());
        measurement.setInseam(updatedMeasurement.getInseam());
        measurement.setNotes(updatedMeasurement.getNotes());

        return measurementRepository.save(measurement);
    }

    // Get all measurements for Admin panel
    public List<AdminMeasurementResponse> getAllMeasurements() {

        return measurementRepository.findAllByOrderByIdDesc()
                .stream()
                .map(measurement -> {

                    String customerName = customerRepository
                            .findById(measurement.getCustomerId())
                            .map(customer -> customer.getFirstName()
                                    + " " + customer.getLastName())
                            .orElse("Customer not found");

                    String phone = customerRepository
                            .findById(measurement.getCustomerId())
                            .map(customer -> customer.getPhone())
                            .orElse("Not available");

                    return new AdminMeasurementResponse(
                            measurement.getId(),
                            measurement.getCustomerId(),
                            customerName,
                            phone,
                            measurement.getBust(),
                            measurement.getWaist(),
                            measurement.getHip(),
                            measurement.getShoulder(),
                            measurement.getArmhole(),
                            measurement.getSleeveLength(),
                            measurement.getBlouseLength(),
                            measurement.getKurtiLength(),
                            measurement.getPantLength(),
                            measurement.getInseam(),
                            measurement.getNotes()
                    );
                })
                .toList();
    }

    // Response format for Admin panel
    public record AdminMeasurementResponse(
            Long id,
            Long customerId,
            String name,
            String phone,
            String bust,
            String waist,
            String hip,
            String shoulder,
            String armhole,
            String sleeveLength,
            String blouseLength,
            String kurtiLength,
            String pantLength,
            String inseam,
            String notes
    ) {}
}
