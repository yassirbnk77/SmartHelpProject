package com.smarthelp.dto.chat;

/**
 * DTO for chat message response
 * 
 * @author SmartHelp Team
 */
public record ChatMessageResponse(
        String response,
        String sessionId
) {}
