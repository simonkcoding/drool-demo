# Drools Rules Format Guide

This document describes the different Drools rule formats available and how to convert between them.

## Available Rule Formats

| Format | File Extension | Description |
|---------|----------------|-------------|
| **DRL** | `.drl` | Drools Rule Language - text-based, most common format |
| **XML** | `.xml` | XML-based rule definition |
| **Decision Table** | `.xlsx` / `.csv` | Tabular format for rule definitions (Excel-compatible) |

## File Locations

```
drool/
├── src/main/resources/
│   ├── discount-rules.drl              # Original DRL (unchanged)
│   ├── discount-rules.xml              # XML version of rules
│   ├── discount-rules-decision-table.csv # Decision table (Excel-compatible)
│   └── discount-rules-converted.drl    # Auto-converted from XML
└── src/main/java/com/example/drool/util/
    └── RulesConverter.java              # XML to DRL converter utility
```

## Format Comparison

### DRL Format (discount-rules.drl)

**Advantages:**
- Most common Drools format
- Easy to read and write
- Direct support in all Drools versions
- Natural language-like syntax

**Example:**
```java
rule "Apply 20% Discount for High Value Orders"
    salience 100
    no-loop true
    when
        $order : Order(
            totalAmount > 1000,
            discountApplied == false,
            status == "PENDING"
        )
    then
        $order.setDiscount($order.getTotalAmount().multiply(new BigDecimal("0.20")));
end
```

### XML Format (discount-rules.xml)

**Advantages:**
- Structured and XML-compliant
- Can be validated with XML schemas
- Good for automated generation
- Easier to parse programmatically

**Example:**
```xml
<rule name="Apply 20% Discount for High Value Orders">
    <attribute name="salience">100</attribute>
    <when>
        <eval>$order.getTotalAmount() &gt; 1000</eval>
        <eval>$order.isDiscountApplied() == false</eval>
    </when>
    <then>
        <java>$order.setDiscount($order.getTotalAmount().multiply(new java.math.BigDecimal("0.20")));</java>
    </then>
</rule>
```

### Decision Table Format (discount-rules-decision-table.csv)

**Advantages:**
- Business-friendly - non-programmers can edit rules in Excel
- Great for tabular rule logic (many similar rules)
- Easy to maintain large rule sets
- Visual format

**Example:**
| Condition | Condition | Condition | Result | Result |
|-----------|-----------|-----------|---------|
| Order Total Amount | Order Status | Discount Amount | Order Status |
| > 1000 | == PENDING | $300 | DISCOUNT_20 |

**Excel Decision Table Structure:**
```
RuleSet | Package Name
Import  | Model Class 1
Import  | Model Class 2
...
# Comment
CONDITION
Condition Column 1 | Condition Column 2 | Condition Column N
$param | $param
Condition Value 1 | Condition Value 2 | Condition Value N
RESULT
Result Column 1 | Result Column N
Action Value 1 | Action Value N
```

## Using the RulesConverter Utility

### Convert XML to DRL

**Command Line:**
```bash
java -cp "target/classes:$(mvn dependency:build-classpath -q -Dmdep.outputFile=/dev/stdout)" \
  com.example.drool.util.RulesConverter \
  src/main/resources/discount-rules.xml
```

**Programmatic:**
```java
import com.example.drool.util.RulesConverter;

String xmlContent = Files.readString(Path.of("discount-rules.xml"));
String drl = RulesConverter.convertXmlToDrl(xmlContent);

Files.writeString(Path.of("output.drl"), drl);
```

### Converter Features

- Converts XML `eval` elements to DRL condition patterns
- Converts XML `java` elements to DRL action statements
- Handles rule attributes (salience, no-loop, date-effective, etc.)
- Converts queries and functions
- Translates Java getter syntax to DRL property syntax

### Limitations

- Simple pattern matching only (complex patterns may need manual adjustment)
- String-based conversion (no semantic analysis)
- Java code in `eval` is passed through as-is

## Loading Different Rule Formats

### Loading DRL (Current Implementation)
```java
KieFileSystem kieFileSystem = kieServices.newKieFileSystem();
kieFileSystem.write(ResourceFactory.newClassPathResource("discount-rules.drl"));
```

### Loading XML
```java
KieFileSystem kieFileSystem = kieServices.newKieFileSystem();
kieFileSystem.write(ResourceFactory.newClassPathResource("discount-rules.xml"));
```

### Loading Decision Tables

```java
// Add drools-decision-tables dependency
DecisionTableConfiguration dtConfig = DecisionTableConfiguration.parse(resource);
KieBase kieBase = kieServices.newKieBuilder()
    .add(dtConfig)
    .build();
```

## Summary

| Format | Best For | Current Status |
|---------|-----------|----------------|
| DRL | Most use cases, simple rules | ✅ Active and working |
| XML | Automated generation, programmatic editing | ✅ Created, ready to use |
| Decision Table | Business users, tabular rules | ✅ Created CSV template |
| XML → DRL | Format migration | ✅ Utility created and tested |

## Notes

1. **Original DRL unchanged** - The `discount-rules.drl` file remains unchanged
2. **Original code unchanged** - All existing Java code remains the same
3. **XML format** - Uses Drools 5.0 XML schema with proper escaping (`&gt;` for `>`)
4. **Decision table** - CSV format that opens in Excel with proper Drools decision table structure
5. **Converter utility** - Standalone tool with `main()` method for command-line use

## Quick Reference

| Symbol | XML Escape | DRL | Description |
|--------|-------------|-----|-------------|
| Greater than | `&gt;` | `>` | |
| Less than | `&lt;` | `<` | |
| Greater than or equal | `&gt;=` | `>=` | |
| Less than or equal | `&lt;=` | `<=` | |
| And | `&amp;&amp;` | `&&` | |
