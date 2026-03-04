package com.example.drool.controller;

import com.example.drool.dto.OrderResponse;
import com.example.drool.service.DroolsService;
import com.example.model.Customer;
import com.example.model.Order;
import com.example.model.Product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/rules")
@CrossOrigin(origins = "*")
public class RuleController {

    private final DroolsService droolsService;

    @Autowired
    public RuleController(DroolsService droolsService) {
        this.droolsService = droolsService;
    }

    /**
     * Process a single order through Drools rules
     * POST /api/rules/process
     */
    @PostMapping("/process")
    public ResponseEntity<OrderResponse> processOrder(@RequestBody OrderRequest request) {
        OrderResponse response = droolsService.processOrder(
                request.getOrder(),
                request.getCustomer(),
                request.getProducts()
        );
        return ResponseEntity.ok(response);
    }

    /**
     * Create and process a new order with customer details
     * POST /api/rules/order
     */
    @PostMapping("/order")
    public ResponseEntity<OrderResponse> createAndProcessOrder(@RequestBody NewOrderRequest request) {
        // Create order
        Order order = new Order(
                request.getOrderId(),
                request.getCustomerId(),
                request.getTotalAmount(),
                request.getShippingCost()
        );

        // Create customer
        Customer customer = new Customer(
                request.getCustomerId(),
                request.getCustomerName(),
                request.getCustomerTier(),
                request.isBlacklisted(),
                request.getOrderCount()
        );

        // Process order
        OrderResponse response = droolsService.processOrder(order, customer, request.getProducts());

        return ResponseEntity.ok(response);
    }

    /**
     * Get order by ID (simplified demo endpoint)
     * GET /api/rules/order/{id}
     */
    @GetMapping("/order/{id}")
    public ResponseEntity<String> getOrder(@PathVariable String id) {
        return ResponseEntity.ok("Order endpoint - order ID: " + id + ". This is a demo endpoint.");
    }

    /**
     * Health check endpoint
     * GET /api/rules/health
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Drools Rule Engine is running!");
    }

    // Request DTOs
    public static class OrderRequest {
        private Order order;
        private Customer customer;
        private List<Product> products;

        // Getters and Setters
        public Order getOrder() {
            return order;
        }

        public void setOrder(Order order) {
            this.order = order;
        }

        public Customer getCustomer() {
            return customer;
        }

        public void setCustomer(Customer customer) {
            this.customer = customer;
        }

        public List<Product> getProducts() {
            return products;
        }

        public void setProducts(List<Product> products) {
            this.products = products;
        }
    }

    public static class NewOrderRequest {
        private String orderId;
        private String customerId;
        private String customerName;
        private String customerTier;
        private boolean blacklisted;
        private int orderCount;
        private BigDecimal totalAmount;
        private BigDecimal shippingCost;
        private List<Product> products;

        // Getters and Setters
        public String getOrderId() {
            return orderId;
        }

        public void setOrderId(String orderId) {
            this.orderId = orderId;
        }

        public String getCustomerId() {
            return customerId;
        }

        public void setCustomerId(String customerId) {
            this.customerId = customerId;
        }

        public String getCustomerName() {
            return customerName;
        }

        public void setCustomerName(String customerName) {
            this.customerName = customerName;
        }

        public String getCustomerTier() {
            return customerTier;
        }

        public void setCustomerTier(String customerTier) {
            this.customerTier = customerTier;
        }

        public boolean isBlacklisted() {
            return blacklisted;
        }

        public void setBlacklisted(boolean blacklisted) {
            this.blacklisted = blacklisted;
        }

        public int getOrderCount() {
            return orderCount;
        }

        public void setOrderCount(int orderCount) {
            this.orderCount = orderCount;
        }

        public BigDecimal getTotalAmount() {
            return totalAmount;
        }

        public void setTotalAmount(BigDecimal totalAmount) {
            this.totalAmount = totalAmount;
        }

        public BigDecimal getShippingCost() {
            return shippingCost;
        }

        public void setShippingCost(BigDecimal shippingCost) {
            this.shippingCost = shippingCost;
        }

        public List<Product> getProducts() {
            return products;
        }

        public void setProducts(List<Product> products) {
            this.products = products;
        }
    }
}
