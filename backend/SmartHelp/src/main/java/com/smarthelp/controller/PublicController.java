package com.smarthelp.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Public endpoints that don't require authentication
 * 
 * @author SmartHelp Team
 */
@RestController
@RequestMapping("/public")
@Tag(name = "Public", description = "Public endpoints")
public class PublicController {

    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Check if the API is running")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "message", "SmartHelp API is running",
            "version", "1.0.0"
        ));
    }

    @GetMapping("/info")
    @Operation(summary = "API information", description = "Get API information")
    public ResponseEntity<Map<String, Object>> info() {
        return ResponseEntity.ok(Map.of(
            "name", "SmartHelp API",
            "description", "API REST pour l'application SaaS de support client avec chatbot IA",
            "version", "1.0.0",
            "features", Map.of(
                "authentication", "JWT",
                "chatbot", "OpenAI/Gemini",
                "fileUpload", "Enabled",
                "emailNotifications", "Enabled"
            )
        ));
    }
}
