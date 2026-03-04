package com.example.drool.dto;

import com.example.model.Order;
import java.util.List;

public class OrderResponse {
    private Order order;
    private List<String> appliedRules;
    private int rulesFired;

    public OrderResponse() {
    }

    public OrderResponse(Order order, List<String> appliedRules, int rulesFired) {
        this.order = order;
        this.appliedRules = appliedRules;
        this.rulesFired = rulesFired;
    }

    public Order getOrder() {
        return order;
    }

    public void setOrder(Order order) {
        this.order = order;
    }

    public List<String> getAppliedRules() {
        return appliedRules;
    }

    public void setAppliedRules(List<String> appliedRules) {
        this.appliedRules = appliedRules;
    }

    public int getRulesFired() {
        return rulesFired;
    }

    public void setRulesFired(int rulesFired) {
        this.rulesFired = rulesFired;
    }
}
