package com.smarthelp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

/**
 * Main application class for SmartHelp Customer Support SaaS
 * 
 * @author SmartHelp Team
 * @version 1.0.0
 */
@SpringBootApplication
@EnableAsync
public class SmartHelpApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartHelpApplication.class, args);
    }
}
