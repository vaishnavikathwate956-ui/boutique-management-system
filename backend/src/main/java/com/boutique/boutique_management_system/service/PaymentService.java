
package com.boutique.boutique_management_system.service;

import com.boutique.boutique_management_system.entity.Payment;
import com.boutique.boutique_management_system.repository.PaymentRepository;
import com.boutique.boutique_management_system.repository.CustomerRepository;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final CustomerRepository customerRepository;

    public PaymentService(
            PaymentRepository paymentRepository,
            CustomerRepository customerRepository) {
        this.paymentRepository = paymentRepository;
        this.customerRepository = customerRepository;
    }

    // Customer: Get payment history
    public List<Payment> getCustomerPayments(Long customerId) {
        if (!customerRepository.existsById(customerId)) {
            throw new RuntimeException("Customer not found");
        }

        return paymentRepository.findByCustomerIdOrderByDateDesc(customerId);
    }

    // Admin: Get all payment records
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    // Admin: Create payment record
    public Payment createPayment(Payment payment) {

        if (payment.getCustomerId() == null ||
                !customerRepository.existsById(payment.getCustomerId())) {
            throw new RuntimeException("Customer not found");
        }

        if (payment.getAmount() == null ||
                payment.getAmount().compareTo(BigDecimal.ZERO) < 0) {
            throw new RuntimeException("Invalid payment amount");
        }

        if (payment.getStatus() == null ||
                !List.of("Paid", "Pending", "Failed").contains(payment.getStatus())) {
            throw new RuntimeException("Invalid payment status");
        }

        payment.setId(null);
        payment.setInvoice(null);

        Payment savedPayment = paymentRepository.save(payment);

        savedPayment.setInvoice(
                "INV-" + String.format("%04d", savedPayment.getId())
        );

        return paymentRepository.save(savedPayment);
    }

    // Admin: Update payment information
    public Payment updatePayment(Long id, Payment updatedPayment) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found"));

        if (updatedPayment.getAmount() != null &&
                updatedPayment.getAmount().compareTo(BigDecimal.ZERO) >= 0) {
            payment.setAmount(updatedPayment.getAmount());
        }

        if (updatedPayment.getMethod() != null) {
            payment.setMethod(updatedPayment.getMethod());
        }

        if (updatedPayment.getStatus() != null &&
                List.of("Paid", "Pending", "Failed").contains(updatedPayment.getStatus())) {
            payment.setStatus(updatedPayment.getStatus());
        }

        return paymentRepository.save(payment);
    }
}
