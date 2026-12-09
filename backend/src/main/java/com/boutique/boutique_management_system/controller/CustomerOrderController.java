
package com.boutique.boutique_management_system.controller;

import com.boutique.boutique_management_system.entity.CustomerOrder;
import com.boutique.boutique_management_system.service.CustomerOrderService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://stitch-and-style-deployment.vercel.app",
    "https://stitch-and-style-deployment-44kc7jqx2.vercel.app"
})
public class CustomerOrderController {

    private final CustomerOrderService orderService;

    public CustomerOrderController(CustomerOrderService orderService) {
        this.orderService = orderService;
    }

    public record CreateOrderRequest(
            Long serviceId,
            String specialInstructions,
            LocalDate preferredDeliveryDate
    ) {}

    public record StatusUpdateRequest(String status) {}

    public record AssignTailorRequest(Long tailorId) {}

    // Customer: create order
    @PostMapping("/{customerId}")
    public ResponseEntity<CustomerOrder> createOrder(
            @PathVariable Long customerId,
            @RequestBody CreateOrderRequest request) {

        CustomerOrder savedOrder = orderService.createOrder(
                customerId,
                request.serviceId(),
                request.specialInstructions(),
                request.preferredDeliveryDate()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(savedOrder);
    }

    // Customer: view their own orders
    @GetMapping("/{customerId}")
    public ResponseEntity<List<CustomerOrder>> getCustomerOrders(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                orderService.getCustomerOrders(customerId)
        );
    }

    // Tailor: view orders assigned to a particular tailor
    @GetMapping("/tailor/{tailorId}")
public ResponseEntity<List<CustomerOrderService.TailorOrderResponse>> getTailorOrders(
        @PathVariable Long tailorId) {
    return ResponseEntity.ok(orderService.getTailorOrders(tailorId));
}
    // Admin: view all customer orders
    @GetMapping
    public ResponseEntity<List<CustomerOrderService.AdminOrderResponse>>
            getAllOrders() {

        return ResponseEntity.ok(orderService.getAllOrders());
    }

    // Admin: assign tailor to an order
    @PutMapping("/{orderId}/assign-tailor")
    public ResponseEntity<CustomerOrder> assignTailor(
            @PathVariable Long orderId,
            @RequestBody AssignTailorRequest request) {

        return ResponseEntity.ok(
                orderService.assignTailor(orderId, request.tailorId())
        );
    }

    // Admin: update an order's status
    @PutMapping("/{orderId}/status")
    public ResponseEntity<CustomerOrder> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestBody StatusUpdateRequest request) {

        return ResponseEntity.ok(
                orderService.updateOrderStatus(orderId, request.status())
        );
    }
}
