package com.example.drool.service;

import com.example.drool.dto.OrderResponse;
import com.example.model.Customer;
import com.example.model.Order;
import com.example.model.Product;
import org.kie.api.KieServices;
import org.kie.api.builder.KieBuilder;
import org.kie.api.builder.KieFileSystem;
import org.kie.api.builder.Message;
import org.kie.api.runtime.KieContainer;
import org.kie.api.runtime.KieSession;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;

@Service
public class DroolsService {

    private KieContainer kieContainer;

    @PostConstruct
    public void init() {
        KieServices kieServices = KieServices.Factory.get();
        KieFileSystem kieFileSystem = kieServices.newKieFileSystem();

        // Load DRL file from classpath
        kieFileSystem.write(kieServices.getResources().newClassPathResource("discount-rules.drl"));

        KieBuilder kieBuilder = kieServices.newKieBuilder(kieFileSystem);
        kieBuilder.buildAll();

        // Check for errors
        if (kieBuilder.getResults().hasMessages(Message.Level.ERROR)) {
            throw new RuntimeException("Drools build errors: " + kieBuilder.getResults().toString());
        }

        this.kieContainer = kieServices.newKieContainer(kieBuilder.getKieModule().getReleaseId());
    }

    /**
     * Process an order through Drools rules engine
     * @param order The order to process
     * @param customer The customer associated with order
     * @param products List of products in the order
     * @return OrderResponse containing the processed order and applied rules
     */
    public OrderResponse processOrder(Order order, Customer customer, List<Product> products) {
        // Create a new session for each request
        KieSession kieSession = kieContainer.newKieSession();

        // Create audit log list (global variable in rules)
        List<String> auditLog = new ArrayList<>();
        kieSession.setGlobal("auditLog", auditLog);

        try {
            // Insert facts into working memory
            kieSession.insert(order);
            kieSession.insert(customer);

            if (products != null) {
                for (Product product : products) {
                    kieSession.insert(product);
                }
            }

            // Fire all rules
            int rulesFired = kieSession.fireAllRules();

            // Return processed order with audit log
            return new OrderResponse(order, new ArrayList<>(auditLog), rulesFired);
        } finally {
            // Always dispose of session after use
            kieSession.dispose();
        }
    }

    /**
     * Process multiple orders in batch
     * @param orders List of orders to process
     * @return List of OrderResponse containing processed orders and applied rules
     */
    public List<OrderResponse> processOrders(List<Order> orders) {
        List<OrderResponse> processedOrders = new ArrayList<>();

        for (Order order : orders) {
            KieSession session = kieContainer.newKieSession();
            List<String> auditLog = new ArrayList<>();
            session.setGlobal("auditLog", auditLog);

            try {
                session.insert(order);
                int rulesFired = session.fireAllRules();
                processedOrders.add(new OrderResponse(order, new ArrayList<>(auditLog), rulesFired));
            } finally {
                session.dispose();
            }
        }

        return processedOrders;
    }
}
