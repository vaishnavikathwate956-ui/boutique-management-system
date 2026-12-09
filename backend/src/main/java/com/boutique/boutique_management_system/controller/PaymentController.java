
package com.boutique.boutique_management_system.controller;

import com.boutique.boutique_management_system.entity.Payment;
import com.boutique.boutique_management_system.service.PaymentService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://stitch-and-style-deployment.vercel.app",
    "https://stitch-and-style-deployment-44kc7jqx2.vercel.app"
})
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // Admin: View all payments
    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    // Customer: View their payment history
    @GetMapping("/{customerId}")
    public List<Payment> getCustomerPayments(
            @PathVariable Long customerId) {
        return paymentService.getCustomerPayments(customerId);
    }

    // Admin: Create payment
    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) {
        return paymentService.createPayment(payment);
    }

    // Admin: Update payment
    @PutMapping("/{id}")
    public Payment updatePayment(
            @PathVariable Long id,
            @RequestBody Payment payment) {
        return paymentService.updatePayment(id, payment);
    }
}
