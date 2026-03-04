package com.example.model;

import java.math.BigDecimal;

public class Product {
    private String id;
    private String name;
    private String category;      // "winter_wear", "summer_wear", etc.
    private String orderId;
    private BigDecimal price;
    private int quantity;

    public Product() {
    }

    public Product(String id, String name, String category, String orderId, BigDecimal price, int quantity) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.orderId = orderId;
        this.price = price;
        this.quantity = quantity;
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

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getOrderId() {
        return orderId;
    }

    public void setOrderId(String orderId) {
        this.orderId = orderId;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    @Override
    public String toString() {
        return "Product{" +
                "id='" + id + '\'' +
                ", name='" + name + '\'' +
                ", category='" + category + '\'' +
                ", orderId='" + orderId + '\'' +
                ", price=" + price +
                ", quantity=" + quantity +
                '}';
    }
}
