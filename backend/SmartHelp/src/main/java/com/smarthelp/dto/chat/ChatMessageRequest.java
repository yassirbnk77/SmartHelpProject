package com.smarthelp.dto.chat;

import jakarta.validation.constraints.NotBlank;

/**
 * DTO for chat message request
 * 
 * @author SmartHelp Team
 */
public record ChatMessageRequest(
        String sessionId,
        
        @NotBlank(message = "Message is required")
        String message
) {}
