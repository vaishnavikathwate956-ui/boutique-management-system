
package com.boutique.boutique_management_system.controller;

import com.boutique.boutique_management_system.entity.Customer;
import com.boutique.boutique_management_system.service.CustomerService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://stitch-and-style-deployment.vercel.app",
    "https://stitch-and-style-deployment-44kc7jqx2.vercel.app"
})
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping("/register")
    public ResponseEntity<Customer> registerCustomer(
            @RequestBody Customer customer) {
        Customer savedCustomer =
                customerService.registerCustomer(customer);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedCustomer);
    }

    @PostMapping("/login")
    public ResponseEntity<Customer> loginCustomer(
            @RequestBody CustomerLoginRequest request) {
        Customer customer = customerService.loginCustomer(
                request.email(),
                request.password()
        );

        return ResponseEntity.ok(customer);
    }

    @GetMapping
    public ResponseEntity<List<Customer>> getAllCustomers() {
        return ResponseEntity.ok(customerService.getAllCustomers());
    }

    // Get one customer's profile
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                customerService.getCustomerById(id)
        );
    }

    // Update customer's profile
    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(
            @PathVariable Long id,
            @RequestBody Customer customer) {
        return ResponseEntity.ok(
                customerService.updateCustomer(id, customer)
        );
    }

    public record CustomerLoginRequest(String email, String password) {}
}
