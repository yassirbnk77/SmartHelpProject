package com.smarthelp.controller;

import com.smarthelp.dto.chat.ChatMessageRequest;
import com.smarthelp.dto.chat.ChatMessageResponse;
import com.smarthelp.model.ChatMessage;
import com.smarthelp.service.AiChatService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

/**
 * AI Chat controller for chatbot interactions
 * 
 * @author SmartHelp Team
 */
@RestController
@RequestMapping("/chat")
@Tag(name = "Chat", description = "AI chatbot endpoints")
public class ChatController {

    private final AiChatService aiChatService;

    public ChatController(AiChatService aiChatService) {
        this.aiChatService = aiChatService;
    }

    @PostMapping("/message")
    @Operation(summary = "Send chat message", description = "Send message to AI chatbot and get response")
    public ResponseEntity<ChatMessageResponse> sendMessage(@Valid @RequestBody ChatMessageRequest request) {
        String sessionId = request.sessionId();
        String message = request.message();
        
        if (sessionId == null || sessionId.isEmpty()) {
            sessionId = UUID.randomUUID().toString();
        }
        
        String response = aiChatService.chat(sessionId, message);
        
        return ResponseEntity.ok(new ChatMessageResponse(response, sessionId));
    }

    @GetMapping("/history/{sessionId}")
    @Operation(summary = "Get chat history", description = "Get conversation history for a session")
    public ResponseEntity<List<ChatMessage>> getHistory(@PathVariable String sessionId) {
        return ResponseEntity.ok(aiChatService.getConversationHistory(sessionId));
    }
}
