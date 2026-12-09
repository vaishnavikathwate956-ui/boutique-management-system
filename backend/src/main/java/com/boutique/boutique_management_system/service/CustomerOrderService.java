
package com.boutique.boutique_management_system.service;

import com.boutique.boutique_management_system.entity.Customer;
import com.boutique.boutique_management_system.entity.CustomerOrder;
import com.boutique.boutique_management_system.entity.DesignPreference;
import com.boutique.boutique_management_system.entity.Measurement;
import com.boutique.boutique_management_system.entity.Service;
import com.boutique.boutique_management_system.entity.Tailor;

import com.boutique.boutique_management_system.repository.CustomerOrderRepository;
import com.boutique.boutique_management_system.repository.CustomerRepository;
import com.boutique.boutique_management_system.repository.DesignPreferenceRepository;
import com.boutique.boutique_management_system.repository.MeasurementRepository;
import com.boutique.boutique_management_system.repository.ServiceRepository;
import com.boutique.boutique_management_system.repository.TailorRepository;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@org.springframework.stereotype.Service
public class CustomerOrderService {

    private final CustomerOrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final TailorRepository tailorRepository;
    private final ServiceRepository serviceRepository;
    private final MeasurementRepository measurementRepository;
    private final DesignPreferenceRepository designPreferenceRepository;

    private static final List<String> ORDER_STATUSES =
            List.of("Pending", "In Progress", "Completed", "Cancelled");

    public CustomerOrderService(
            CustomerOrderRepository orderRepository,
            CustomerRepository customerRepository,
            TailorRepository tailorRepository,
            ServiceRepository serviceRepository,
            MeasurementRepository measurementRepository,
            DesignPreferenceRepository designPreferenceRepository) {

        this.orderRepository = orderRepository;
        this.customerRepository = customerRepository;
        this.tailorRepository = tailorRepository;
        this.serviceRepository = serviceRepository;
        this.measurementRepository = measurementRepository;
        this.designPreferenceRepository = designPreferenceRepository;
    }

    // Create a new customer order
    public CustomerOrder createOrder(
            Long customerId,
            Long serviceId,
            String instructions,
            LocalDate deliveryDate) {

        if (!customerRepository.existsById(customerId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Customer not found");
        }

        Service service = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Service not found"));

        if (deliveryDate == null || !deliveryDate.isAfter(LocalDate.now())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a future delivery date");
        }

        CustomerOrder order = new CustomerOrder();
        order.setCustomerId(customerId);
        order.setServiceId(service.getId());
        order.setServiceName(service.getServiceName());
        order.setServiceDescription(service.getDescription());
        order.setSpecialInstructions(instructions);
        order.setPreferredDeliveryDate(deliveryDate);
        order.setStatus("Pending");

        return orderRepository.save(order);
    }

    // Get orders belonging to one customer
    public List<CustomerOrder> getCustomerOrders(Long customerId) {

        if (!customerRepository.existsById(customerId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Customer not found");
        }

        return orderRepository.findByCustomerIdOrderByOrderDateDesc(customerId);
    }

    // Get all orders for admin
    public List<AdminOrderResponse> getAllOrders() {

        return orderRepository.findAll()
                .stream()
                .sorted(Comparator.comparing(
                        CustomerOrder::getOrderDate,
                        Comparator.nullsLast(Comparator.reverseOrder())))
                .map(order -> {

                    String customerName = customerRepository
                            .findById(order.getCustomerId())
                            .map(customer -> customer.getFirstName()
                                    + " " + customer.getLastName())
                            .orElse("Customer not found");

                    String tailorName = "";

                    if (order.getTailorId() != null) {
                        tailorName = tailorRepository
                                .findById(order.getTailorId())
                                .map(Tailor::getName)
                                .orElse("");
                    }

                    BigDecimal servicePrice = serviceRepository
                            .findById(order.getServiceId())
                            .map(Service::getPrice)
                            .orElse(BigDecimal.ZERO);

                    return new AdminOrderResponse(
                            order.getId(),
                            order.getCustomerId(),
                            customerName,
                            order.getServiceId(),
                            order.getServiceName(),
                            servicePrice,
                            order.getOrderDate(),
                            order.getStatus(),
                            order.getTailorId(),
                            tailorName
                    );
                })
                .toList();
    }

    // Get orders assigned to a particular tailor
    // Includes customer contact, measurements and design preferences
    public List<TailorOrderResponse> getTailorOrders(Long tailorId) {

        Tailor tailor = tailorRepository.findById(tailorId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Tailor not found"));

        return orderRepository.findByTailorIdOrderByOrderDateDesc(tailorId)
                .stream()
                .map(order -> {

                    Customer customer = customerRepository
                            .findById(order.getCustomerId())
                            .orElse(null);

                    String customerName = customer != null
                            ? customer.getFirstName() + " " + customer.getLastName()
                            : "Customer not found";

                    String customerPhone = customer != null
                            ? customer.getPhone()
                            : null;

                    Measurement measurement = measurementRepository
                            .findByCustomerId(order.getCustomerId())
                            .orElse(null);

                    DesignPreference design = designPreferenceRepository
                            .findByCustomerId(order.getCustomerId())
                            .orElse(null);

                    BigDecimal servicePrice = serviceRepository
                            .findById(order.getServiceId())
                            .map(Service::getPrice)
                            .orElse(BigDecimal.ZERO);

                    return new TailorOrderResponse(
                            order.getId(),
                            order.getCustomerId(),
                            customerName,
                            customerPhone,
                            order.getServiceId(),
                            order.getServiceName(),
                            servicePrice,
                            order.getOrderDate(),
                            order.getPreferredDeliveryDate(),
                            order.getStatus(),
                            order.getTailorId(),
                            tailor.getName(),

                            // Measurements
                            measurement == null ? null : measurement.getBust(),
                            measurement == null ? null : measurement.getWaist(),
                            measurement == null ? null : measurement.getHip(),
                            measurement == null ? null : measurement.getShoulder(),
                            measurement == null ? null : measurement.getArmhole(),
                            measurement == null ? null : measurement.getSleeveLength(),
                            measurement == null ? null : measurement.getBlouseLength(),
                            measurement == null ? null : measurement.getKurtiLength(),
                            measurement == null ? null : measurement.getPantLength(),
                            measurement == null ? null : measurement.getInseam(),
                            measurement == null ? null : measurement.getNotes(),

                            // Design preferences
                            design == null ? null : design.getOutfit(),
                            design == null ? null : design.getNeckline(),
                            design == null ? null : design.getSleeves(),
                            design == null ? null : design.getFabric(),
                            design == null ? null : design.getColor(),
                            design == null ? null : design.getFit(),
                            design == null ? null : design.getInstructions(),
                            design == null ? null : design.getReferenceImage(),
                            design == null ? null : design.getReferenceImageName()
                    );
                })
                .toList();
    }

    // Assign tailor to an order
    public CustomerOrder assignTailor(Long orderId, Long tailorId) {

        CustomerOrder order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found"));

        Tailor tailor = tailorRepository.findById(tailorId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Tailor not found"));

        if (!"Available".equalsIgnoreCase(tailor.getAvailability())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected tailor is not available");
        }

        order.setTailorId(tailorId);

        return orderRepository.save(order);
    }

    // Update order progress
    public CustomerOrder updateOrderStatus(Long orderId, String status) {

        if (status == null || !ORDER_STATUSES.contains(status)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid order status");
        }

        CustomerOrder order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found"));

        order.setStatus(status);

        return orderRepository.save(order);
    }

    // Admin order response
    public record AdminOrderResponse(
            Long id,
            Long customerId,
            String customer,
            Long serviceId,
            String service,
            BigDecimal amount,
            LocalDateTime date,
            String status,
            Long tailorId,
            String tailorName
    ) {}

    // Tailor order response
    public record TailorOrderResponse(
            Long id,
            Long customerId,
            String customer,
            String customerPhone,
            Long serviceId,
            String service,
            BigDecimal amount,
            LocalDateTime date,
            LocalDate preferredDeliveryDate,
            String status,
            Long tailorId,
            String tailorName,

            // Measurements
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
            String measurementNotes,

            // Design preferences
            String outfit,
            String neckline,
            String sleeves,
            String fabric,
            String color,
            String fit,
            String designInstructions,
            String referenceImage,
            String referenceImageName
    ) {}
}
