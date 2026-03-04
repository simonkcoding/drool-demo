# Drools Pricing Engine

A full-stack application demonstrating Drools rule engine integration with a React frontend and Spring Boot backend for pricing and business rule automation.

## Project Structure

```
drool/
├── react/                          # React Frontend
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── components/              # React components
│   │   ├── services/               # API service layer
│   │   │   └── api.js           # Axios API configuration
│   │   ├── App.jsx               # Main application component
│   │   ├── App.css               # Dark theme styles
│   │   └── main.jsx             # Application entry point
│   ├── package.json               # Frontend dependencies
│   └── vite.config.js            # Vite configuration
│
└── springboot/                     # Spring Boot Backend
    ├── src/main/
    │   ├── java/com/example/
    │   │   ├── drool/
    │   │   │   ├── config/
    │   │   │   │   └── DroolsConfig.java
    │   │   │   ├── controller/
    │   │   │   │   └── RuleController.java
    │   │   │   ├── service/
    │   │   │   │   └── DroolsService.java
    │   │   │   ├── dto/
    │   │   │   │   └── OrderResponse.java
    │   │   │   └── DroolApplication.java
    │   │   └── model/
    │   │       ├── Customer.java
    │   │       ├── Order.java
    │   │       └── Product.java
    │   └── resources/
    │       ├── application.yml       # Spring Boot configuration
    │       └── discount-rules.drl   # Drools business rules
    ├── pom.xml                    # Maven dependencies
    └── README.md                  # Backend-specific documentation
```

## Technologies

- **Frontend**: React 19.2.0, Vite, Axios
- **Backend**: Spring Boot 3.2.3, Drools 8.44.0.Final, Java 17+
- **Build Tools**: Maven (backend), npm/Vite (frontend)

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- Node.js 16+ and npm

## Getting Started

### Backend Installation & Setup

```bash
cd springboot

# Build the project
mvn clean install

# Run the backend (will start on port 8080)
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Installation & Setup

```bash
cd react

# Install dependencies
npm install

# Start the development server (will start on port 5173)
npm run dev
```

The frontend will start on `http://localhost:5173`

## Running Backend and Frontend Concurrently

### Option 1: Separate Terminal Windows (Recommended)

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd springboot
mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd react
npm run dev
```

### Option 2: Using npm-run-all

1. Install `npm-run-all` globally:
```bash
npm install -g npm-run-all
```

2. From the root `drool/` directory, create a `package.json`:
```bash
cd /Users/simonkwok/sandbox/drool
cat > package.json << 'EOF'
{
  "name": "drool-fullstack",
  "scripts": {
    "dev": "npm-run-all --parallel dev:*",
    "dev:backend": "cd springboot && mvn spring-boot:run",
    "dev:frontend": "cd react && npm run dev"
  }
}
EOF
```

3. Run both services:
```bash
npm run dev
```

### Option 3: Using background processes

```bash
# Start backend in background
cd springboot && mvn spring-boot:run &

# Start frontend in background
cd react && npm run dev &
```

### Option 4: Using tmux (Recommended for development)

```bash
# Create a tmux session
tmux new -s drool

# Split the window into panes (Ctrl+b then %)

# Backend pane (top):
cd springboot && mvn spring-boot:run

# Frontend pane (bottom):
cd react && npm run dev

# Detach: Ctrl+b then d
# Reattach: tmux attach -t drool
```

## API Endpoints

### Health Check
```bash
GET http://localhost:8080/api/rules/health
```

### Create and Process Order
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
      "name": "Sample Product",
      "category": "general",
      "orderId": "ORD-001",
      "price": 120.00,
      "quantity": 10
    }
  ]
}
```

## Drools Business Rules

The `discount-rules.drl` file contains the following business rules:

| Rule | Salience | Condition | Action |
|------|----------|-----------|--------|
| Reject Blacklisted Customers | 200 | Customer is blacklisted | Reject order |
| Apply 20% Discount for High Value Orders | 100 | Order total >= $1000 | 20% discount |
| Apply Combined VIP + High Value Discount | 90 | VIP customer + Order >= $1000 | 30% discount |
| Apply 10% Discount for VIP Customers | 80 | Customer is VIP tier | 10% discount |
| Apply Collectibles Discount | 70 | Order contains collectibles products | 15% discount |
| Free Shipping | 60 | Order total >= $50 | $0 shipping cost |
| Flag Suspicious High Value Orders | 30 | Order > $5000 + New customer (<5 orders) | Flag for review |
| Calculate Tax | 10 | Valid orders | 8% tax calculation |

## Frontend Presets

The React UI includes preset buttons for quick testing:

1. **20% Discount** - High value order ($1200)
2. **VIP Discount** - VIP customer ($500)
3. **Free Shipping** - Order qualifies for free shipping ($100)
4. **Collectibles Discount** - Order with collectibles products ($800)
5. **Order Rejection** - Blacklisted customer (tests rejection)
6. **Suspicious Order** - High value ($6000) from new customer
7. **No Rules** - Small order that triggers no rules ($25)
8. **Combined Discounts** - VIP customer + High value ($2000)

## Features

### Frontend
- Dark theme with CSS custom properties
- Form-based order input with customer details
- Product management (add/remove products)
- Preset buttons for quick rule testing
- Real-time results display showing:
  - Order status with visual indicators
  - Pricing breakdown (discounts, shipping, tax)
  - Applied rules with audit log
  - Order summary

### Backend
- Drools rule engine integration
- RESTful API endpoints
- Cross-origin support for frontend
- Order response DTO with applied rules
- Tax calculation with custom functions

## Testing

### Test with the Frontend
1. Start both backend and frontend (see "Running Backend and Frontend Concurrently" above)
2. Open http://localhost:5173 in your browser
3. Click any preset button to populate the form
4. Click "Process Order"
5. View the results in the "Drools Rules Result" panel

### Test with cURL
```bash
# Test health
curl http://localhost:8080/api/rules/health

# Test order with 20% discount
curl -X POST http://localhost:8080/api/rules/order \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORD-001",
    "customerId": "CUST-001",
    "customerName": "Test Customer",
    "customerTier": "STANDARD",
    "blacklisted": false,
    "orderCount": 5,
    "totalAmount": 1200.00,
    "shippingCost": 15.00,
    "products": []
  }'
```

## Troubleshooting

### Port Already in Use
If you see "Port 8080 was already in use":
```bash
# Find and kill the process
lsof -ti:8080 | xargs kill -9

# Or use a different port in application.yml
```

### Frontend Not Connecting to Backend
- Ensure backend is running on port 8080
- Check the API service configuration in `react/src/services/api.js`
- Verify CORS settings in `RuleController.java`

### Rules Not Firing
- Check the backend console for Drools compilation errors
- Verify the rule conditions match your test data
- Review the audit log in the API response

## Development

### Adding New Rules
1. Edit `springboot/src/main/resources/discount-rules.drl`
2. Restart the backend to reload rules
3. Test with the frontend or cURL

### Adding New Presets
1. Edit `react/src/App.jsx` - add to the `presets` array
2. Optionally add corresponding rule in the DRL file
3. The frontend will hot-reload automatically

## Dependencies

### Backend
- Spring Boot 3.2.3
- Drools 8.44.0.Final
- Java 17+

### Frontend
- React 19.2.0
- Vite
- Axios
- Node.js 16+

## License

This project is for educational and demonstration purposes.
