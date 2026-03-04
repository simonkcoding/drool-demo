package com.example.drool.util;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/**
 * Demo class to show how to use the RulesConverter utility.
 * Run with: mvn spring-boot:run -Dspring-boot.run.arguments=convert-xml
 */
@Component
public class RulesConverterDemo implements CommandLineRunner {

    @Override
    public void run(String... args) throws Exception {
        if (args.length > 0 && args[0].equals("convert-xml")) {
            System.out.println("=== Drools XML to DRL Converter Demo ===\n");

            String xmlExample = """
                <?xml version="1.0" encoding="UTF-8"?>
                <change-set xmlns="http://drools.org/drools-5.0/kiebase">
                    <add>
                        <rule name="Sample Discount Rule">
                            <attribute name="salience">100</attribute>
                            <when>
                                <eval>$order.getTotalAmount() > 1000</eval>
                                <eval>"PENDING".equals($order.getStatus())</eval>
                            </when>
                            <then>
                                <java>$order.setDiscount($order.getTotalAmount().multiply(new java.math.BigDecimal("0.20")));</java>
                                <java>System.out.println("Discount applied");</java>
                            </then>
                        </rule>
                    </add>
                </change-set>
                """;

            String drl = RulesConverter.convertXmlToDrl(xmlExample);
            System.out.println("Generated DRL:\n");
            System.out.println(drl);
            System.out.println("\n=== End Demo ===");
        } else {
            System.out.println("Run with: mvn spring-boot:run -Dspring-boot.run.arguments=convert-xml");
        }
    }
}
