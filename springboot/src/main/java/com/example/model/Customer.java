package com.example.model;

public class Customer {
    private String id;
    private String name;
    private String tier;          // "VIP", "PREMIUM", "STANDARD"
    private boolean blacklisted;
    private int orderCount;
    private String email;

    public Customer() {
    }

    public Customer(String id, String name, String tier, boolean blacklisted, int orderCount) {
        this.id = id;
        this.name = name;
        this.tier = tier;
        this.blacklisted = blacklisted;
        this.orderCount = orderCount;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getTier() {
        return tier;
    }

    public void setTier(String tier) {
        this.tier = tier;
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

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    @Override
    public String toString() {
        return "Customer{" +
                "id='" + id + '\'' +
                ", name='" + name + '\'' +
                ", tier='" + tier + '\'' +
                ", blacklisted=" + blacklisted +
                ", orderCount=" + orderCount +
                '}';
    }
}
