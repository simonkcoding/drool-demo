package com.example.drool.util;

import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.StringWriter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Utility class to convert Drools XML rule definitions to DRL format.
 */
public class RulesConverter {

    /**
     * Convert Drools XML rule file content to DRL format
     *
     * @param xmlContent The XML content as a String
     * @return The converted DRL content as a String
     */
    public static String convertXmlToDrl(String xmlContent) throws Exception {
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        factory.setNamespaceAware(false);
        DocumentBuilder builder = factory.newDocumentBuilder();
        Document doc = builder.parse(new org.xml.sax.InputSource(new java.io.StringReader(xmlContent)));

        StringBuilder drl = new StringBuilder();

        // Get package name from first rule's rule elements or use default
        Element root = doc.getDocumentElement();
        Element addElement = (Element) root.getElementsByTagName("add").item(0);
        Element resourceElement = (Element) addElement.getElementsByTagName("resource").item(0);

        NodeList rules = root.getElementsByTagName("rule");

        if (rules.getLength() > 0) {
            Element firstRule = (Element) rules.item(0);
            String packageName = extractPackageName(firstRule);
            drl.append("package ").append(packageName != null ? packageName : "com.example.pricing.rules").append(";\n\n");
        } else {
            drl.append("package com.example.pricing.rules;\n\n");
        }

        // Add imports
        drl.append("import com.example.model.Order;\n");
        drl.append("import com.example.model.Customer;\n");
        drl.append("import com.example.model.Product;\n");
        drl.append("import java.math.BigDecimal;\n");
        drl.append("import java.util.List;\n\n");

        // Add global variables
        drl.append("// Global variables - reference external services\n");
        drl.append("global java.util.List auditLog;\n\n");

        // Add queries
        NodeList queries = root.getElementsByTagName("query");
        for (int i = 0; i < queries.getLength(); i++) {
            Element query = (Element) queries.item(i);
            drl.append(convertQuery(query));
        }

        drl.append("\n");

        // Add functions
        NodeList functions = root.getElementsByTagName("function");
        for (int i = 0; i < functions.getLength(); i++) {
            Element function = (Element) functions.item(i);
            drl.append(convertFunction(function));
        }

        drl.append("\n");

        // Add rules
        for (int i = 0; i < rules.getLength(); i++) {
            Element rule = (Element) rules.item(i);
            drl.append(convertRule(rule));
            drl.append("\n");
        }

        return drl.toString();
    }

    /**
     * Convert a single XML rule element to DRL format
     */
    private static String convertRule(Element rule) {
        StringBuilder drl = new StringBuilder();
        String ruleName = rule.getAttribute("name");
        Map<String, String> attributes = extractAttributes(rule);

        drl.append("// ").append(ruleName).append("\n");
        drl.append("rule \"").append(ruleName).append("\"");

        // Add attributes
        for (Map.Entry<String, String> attr : attributes.entrySet()) {
            drl.append("    ").append(attr.getKey()).append(" ").append(attr.getValue()).append("\n");
        }

        // Add when clause
        Element whenElement = getFirstChildElement(rule, "when");
        if (whenElement != null) {
            drl.append("    when\n");
            List<String> conditions = extractConditions(whenElement);
            for (String condition : conditions) {
                drl.append("        ").append(condition).append("\n");
            }
        }

        // Add then clause
        Element thenElement = getFirstChildElement(rule, "then");
        if (thenElement != null) {
            drl.append("    then\n");
            List<String> actions = extractActions(thenElement);
            for (String action : actions) {
                drl.append("        ").append(action).append("\n");
            }
        }

        drl.append("end");

        return drl.toString();
    }

    /**
     * Convert a query element to DRL format
     */
    private static String convertQuery(Element query) {
        StringBuilder drl = new StringBuilder();
        String queryName = query.getAttribute("name");

        drl.append("// Query: ").append(queryName).append("\n");
        drl.append("query \"").append(queryName).append("\"\n");

        Element definition = getFirstChildElement(query, "definition");
        if (definition != null) {
            NodeList bindings = definition.getElementsByTagName("java");
            for (int i = 0; i < bindings.getLength(); i++) {
                Element binding = (Element) bindings.item(i);
                String variableName = binding.getTextContent().trim();
                String typeName = binding.getAttribute("type");
                drl.append("    $").append(variableName).append(" : ").append(typeName).append("\n");
            }
        }

        // Add conditions
        NodeList children = query.getChildNodes();
        for (int i = 0; i < children.getLength(); i++) {
            Node child = children.item(i);
            if (child.getNodeType() == Node.ELEMENT_NODE && !child.getNodeName().equals("definition")) {
                String condition = extractConditionFromEval((Element) child);
                if (condition != null) {
                    drl.append("        ").append(condition).append("\n");
                }
            }
        }

        drl.append("end\n");

        return drl.toString();
    }

    /**
     * Convert a function element to DRL format
     */
    private static String convertFunction(Element function) {
        StringBuilder drl = new StringBuilder();
        String functionName = function.getAttribute("name");
        String returnType = function.getAttribute("type");

        drl.append("// Custom function: ").append(functionName).append("\n");
        drl.append("function ").append(returnType).append(" ").append(functionName).append("(");

        NodeList params = function.getElementsByTagName("parameter");
        List<String> paramList = new ArrayList<>();
        for (int i = 0; i < params.getLength(); i++) {
            Element param = (Element) params.item(i);
            String paramName = param.getAttribute("name");
            String paramType = param.getAttribute("type");
            paramList.add(paramType + " " + paramName);
        }
        drl.append(String.join(", ", paramList));
        drl.append(") {\n");

        Element javaElement = getFirstChildElement(function, "java");
        if (javaElement != null) {
            String javaCode = javaElement.getTextContent().trim();
            drl.append("    ").append(javaCode.replace("\n", "\n    ")).append("\n");
        }

        drl.append("}\n");

        return drl.toString();
    }

    /**
     * Extract rule attributes
     */
    private static Map<String, String> extractAttributes(Element rule) {
        Map<String, String> attributes = new HashMap<>();

        if (rule.hasAttribute("salience")) {
            attributes.put("salience", rule.getAttribute("salience"));
        }
        if (rule.hasAttribute("no-loop")) {
            attributes.put("no-loop", rule.getAttribute("no-loop"));
        }
        if (rule.hasAttribute("date-effective")) {
            attributes.put("date-effective", rule.getAttribute("date-effective"));
        }
        if (rule.hasAttribute("date-expires")) {
            attributes.put("date-expires", rule.getAttribute("date-expires"));
        }
        if (rule.hasAttribute("dialect")) {
            attributes.put("dialect", rule.getAttribute("dialect"));
        }
        if (rule.hasAttribute("activation-group")) {
            attributes.put("activation-group", rule.getAttribute("activation-group"));
        }
        if (rule.hasAttribute("lock-on-active")) {
            attributes.put("lock-on-active", rule.getAttribute("lock-on-active"));
        }

        return attributes;
    }

    /**
     * Extract conditions from the when clause
     */
    private static List<String> extractConditions(Element whenElement) {
        List<String> conditions = new ArrayList<>();
        NodeList children = whenElement.getChildNodes();

        for (int i = 0; i < children.getLength(); i++) {
            Node child = children.item(i);
            if (child.getNodeType() == Node.ELEMENT_NODE) {
                String condition = extractConditionFromEval((Element) child);
                if (condition != null) {
                    conditions.add(condition);
                }
            }
        }

        return conditions;
    }

    /**
     * Extract condition from eval element
     */
    private static String extractConditionFromEval(Element evalElement) {
        String nodeName = evalElement.getNodeName();

        if (nodeName.equals("eval")) {
            String evalContent = evalElement.getTextContent().trim();
            // Convert Java syntax to DRL pattern syntax
            return convertJavaConditionToDrl(evalContent);
        }

        return null;
    }

    /**
     * Convert Java condition syntax to DRL pattern syntax
     */
    private static String convertJavaConditionToDrl(String javaCondition) {
        // Simple conversions from Java getter syntax to DRL pattern syntax
        String drlCondition = javaCondition;

        // Convert getter calls to property access
        drlCondition = drlCondition.replaceAll("\\$([a-zA-Z]+)\\.get([A-Z][a-zA-Z]+)\\(\\)", "$1.$2");
        drlCondition = drlCondition.replaceAll("\\$([a-zA-Z]+)\\.is([A-Z][a-zA-Z]+)\\(\\)", "$1.$2");
        drlCondition = drlCondition.replaceAll("\\$([a-zA-Z]+)\\.set([A-Z][a-zA-Z]+)\\(", "$1.$2(");

        // Convert equals checks
        drlCondition = drlCondition.replaceAll("\"([A-Z_]+)\"\\.equals\\(([^)]+)\\)", "$1 == $2");
        drlCondition = drlCondition.replaceAll("([a-zA-Z0-9_]+)\\.equals\\(\"([a-zA-Z0-9_]+)\"\\)", "$1 == \"$2\"");

        // Convert boolean true/false
        drlCondition = drlCondition.replaceAll("== true", "== true");
        drlCondition = drlCondition.replaceAll("== false", "== false");

        return drlCondition;
    }

    /**
     * Extract actions from the then clause
     */
    private static List<String> extractActions(Element thenElement) {
        List<String> actions = new ArrayList<>();
        NodeList children = thenElement.getChildNodes();

        for (int i = 0; i < children.getLength(); i++) {
            Node child = children.item(i);
            if (child.getNodeType() == Node.ELEMENT_NODE) {
                Element actionElement = (Element) child;
                String action = convertJavaActionToDrl(actionElement);
                actions.add(action);
            }
        }

        return actions;
    }

    /**
     * Convert Java action to DRL syntax
     */
    private static String convertJavaActionToDrl(Element actionElement) {
        String nodeName = actionElement.getNodeName();
        String content = actionElement.getTextContent().trim();

        // Remove trailing semicolons from individual statements
        content = content.replaceAll(";\\s*$", "");

        // Convert Java setter syntax to DRL
        content = convertJavaConditionToDrl(content);

        return content + ";";
    }

    /**
     * Extract package name from rule
     */
    private static String extractPackageName(Element rule) {
        // This is a simplified approach - in practice, package should be declared separately
        return null;
    }

    /**
     * Get first child element with given tag name
     */
    private static Element getFirstChildElement(Element parent, String tagName) {
        NodeList children = parent.getElementsByTagName(tagName);
        if (children.getLength() > 0) {
            return (Element) children.item(0);
        }
        return null;
    }

    /**
     * Main method for command-line conversion
     */
    public static void main(String[] args) {
        if (args.length < 1) {
            System.out.println("Usage: java RulesConverter <xml-file-path>");
            System.out.println("Example: java RulesConverter src/main/resources/discount-rules.xml");
            System.exit(1);
        }

        try {
            String xmlFilePath = args[0];
            String xmlContent = new String(java.nio.file.Files.readAllBytes(java.nio.file.Paths.get(xmlFilePath)));
            String drl = convertXmlToDrl(xmlContent);

            String outputFilePath = xmlFilePath.replace(".xml", "-converted.drl");
            java.nio.file.Files.write(java.nio.file.Paths.get(outputFilePath), drl.getBytes());

            System.out.println("Successfully converted XML to DRL: " + outputFilePath);
        } catch (Exception e) {
            System.err.println("Error converting XML to DRL: " + e.getMessage());
            e.printStackTrace();
            System.exit(1);
        }
    }
}
