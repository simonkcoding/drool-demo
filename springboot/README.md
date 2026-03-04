# Drools Rule Engine with Spring Boot

A Spring Boot application that demonstrates integrating the Drools rule engine for business rule processing.

## Project Structure

```
drool/
├── pom.xml
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── example/
│       │           ├── drool/
│       │           │   ├── config/
│       │           │   │   └── DroolsConfig.java
│       │           │   ├── controller/
│       │           │   │   └── RuleController.java
│       │           │   ├── service/
│       │           │   │   └── DroolsService.java
│       │           │   └── DroolApplication.java
│       │           └── model/
│       │               ├── Customer.java
│       │               ├── Order.java
│       │               └── Product.java
│       └── resources/
│           ├── application.yml
│           └── discount-rules.drl
```

## Prerequisites

- Java 17 or higher
- Maven 3.6+

## Running the Application

### Option 1: Using Maven

```bash
mvn clean install
mvn spring-boot:run
```

### Option 2: Using JAR file

```bash
mvn clean package
java -jar target/drool-1.0.0.jar
```

The application will start on `http://localhost:8080`

## API Endpoints

### 1. Health Check
```bash
GET http://localhost:8080/api/rules/health
```

### 2. Create and Process a New Order
```bash
POST http://localhost:8080/api/rules/order
Content-Type: application/json

{
  "orderId": "ORD-001",
  "customerId": "CUST-001",
  "customerName": "John Doe",
  "customerTier": "VIP",
  "blacklisted": false,
  "orderCount": 10,
  "totalAmount": 1200.00,
  "shippingCost": 15.00,
  "products": [
    {
      "id": "PROD-001",
      "name": "Winter Jacket",
      "category": "winter_wear",
      "orderId": "ORD-001",
      "price": 120.00,
      "quantity": 10
    }
  ]
}
```

### 3. Process an Existing Order
```bash
POST http://localhost:8080/api/rules/process
Content-Type: application/json

{
  "order": {
    "id": "ORD-001",
    "customerId": "CUST-001",
    "totalAmount": 1500.00,
    "shippingCost": 20.00,
    "status": "PENDING"
  },
  "customer": {
    "id": "CUST-001",
    "name": "John Doe",
    "tier": "VIP",
    "blacklisted": false,
    "orderCount": 15
  },
  "products": []
}
```

## Example Scenarios

### Scenario 1: High-Value Order (20% Discount)
```json
{
  "orderId": "ORD-001",
  "customerId": "CUST-001",
  "customerName": "Jane Smith",
  "customerTier": "STANDARD",
  "blacklisted": false,
  "orderCount": 5,
  "totalAmount": 1500.00,
  "shippingCost": 25.00,
  "products": []
}
```
**Expected Result:** 20% discount + Free shipping

### Scenario 2: VIP Customer (10% Discount)
```json
{
  "orderId": "ORD-002",
  "customerId": "CUST-002",
  "customerName": "VIP Customer",
  "customerTier": "VIP",
  "blacklisted": false,
  "orderCount": 20,
  "totalAmount": 300.00,
  "shippingCost": 10.00,
  "products": []
}
```
**Expected Result:** 10% VIP discount

### Scenario 3: Blacklisted Customer (Rejected)
```json
{
  "orderId": "ORD-003",
  "customerId": "CUST-003",
  "customerName": "Blocked User",
  "customerTier": "STANDARD",
  "blacklisted": true,
  "orderCount": 1,
  "totalAmount": 500.00,
  "shippingCost": 15.00,
  "products": []
}
```
**Expected Result:** Order rejected

### Scenario 4: Seasonal Winter Discount
```json
{
  "orderId": "ORD-004",
  "customerId": "CUST-004",
  "customerName": "Winter Shopper",
  "customerTier": "STANDARD",
  "blacklisted": false,
  "orderCount": 3,
  "totalAmount": 200.00,
  "shippingCost": 10.00,
  "products": [
    {
      "id": "PROD-001",
      "name": "Winter Coat",
      "category": "winter_wear",
      "orderId": "ORD-004",
      "price": 100.00,
      "quantity": 2
    }
  ]
}
```
**Expected Result:** 15% seasonal discount (valid Dec-Mar)

## Drools Rules Summary

| Rule | Salience | Condition | Action |
|------|----------|-----------|--------|
| Reject Blacklisted Customers | 200 | Customer is blacklisted | Reject order |
| Apply 20% Discount | 100 | Order > $1000 | 20% discount |
| Apply VIP Discount | 80 | Customer is VIP | 10% discount |
| Free Shipping | 60 | Order >= $500 | $0 shipping |
| Seasonal Winter Discount | 50 | Winter products, Dec-Mar | 15% discount |
| Flag Suspicious Orders | 30 | Order > $10k, new customer | Flag for review |
| Calculate Tax | 10 | All valid orders | 8% tax calculation |

## Testing with cURL

```bash
# Test health endpoint
curl http://localhost:8080/api/rules/health

# Test high-value order
curl -X POST http://localhost:8080/api/rules/order \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORD-001",
    "customerId": "CUST-001",
    "customerName": "John Doe",
    "customerTier": "STANDARD",
    "blacklisted": false,
    "orderCount": 5,
    "totalAmount": 1500.00,
    "shippingCost": 25.00,
    "products": []
  }'
```

## Dependencies

- Spring Boot 3.2.3
- Drools 8.44.0.Final
- Java 17
