package com.smarthelp.service;

import com.smarthelp.model.*;
import com.smarthelp.repository.ChatConversationRepository;
import com.smarthelp.repository.ChatMessageRepository;
import com.smarthelp.repository.TicketRepository;
import com.smarthelp.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * AI Chat service for chatbot integration with OpenAI/Gemini
 * 
 * @author SmartHelp Team
 */
@Service
public class AiChatService {

    private static final Logger log = LoggerFactory.getLogger(AiChatService.class);

    private final WebClient webClient;
    private final ChatConversationRepository conversationRepository;
    private final ChatMessageRepository messageRepository;
    private final UserRepository userRepository;
    private final TicketRepository ticketRepository;

    @Value("${ai.openai.api-key:}")
    private String openaiApiKey;

    @Value("${ai.gemini.api-key:AIzaSyAtohE_z45Sk-BPg7O4Lqmqz3-ZbRreUBw}")
    private String geminiApiKey;

    public AiChatService(WebClient webClient, 
                        ChatConversationRepository conversationRepository,
                        ChatMessageRepository messageRepository,
                        UserRepository userRepository,
                        TicketRepository ticketRepository) {
        this.webClient = webClient;
        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.ticketRepository = ticketRepository;
    }

    /**
     * Process chat message and return AI response
     */
    @Transactional
    public String chat(String sessionId, String userMessage) {
        User currentUser = getCurrentUserOrCreateAnonymous();
        
        // Get or create conversation
        ChatConversation conversation = conversationRepository.findBySessionId(sessionId)
                .orElseGet(() -> {
                    ChatConversation conv = new ChatConversation(currentUser, sessionId);
                    return conversationRepository.save(conv);
                });

        // Save user message
        ChatMessage userMsg = new ChatMessage(conversation, userMessage, MessageSender.USER);
        messageRepository.save(userMsg);

        // Get AI response
        long startTime = System.currentTimeMillis();
        String aiResponse = getAiResponse(userMessage, conversation);
        long processingTime = System.currentTimeMillis() - startTime;

        // Save AI response
        ChatMessage aiMsg = new ChatMessage(conversation, aiResponse, MessageSender.BOT);
        aiMsg.setAiModelUsed(!geminiApiKey.isEmpty() ? "gemini-2.0-flash" : "gpt-3.5-turbo");
        aiMsg.setProcessingTimeMs(processingTime);
        messageRepository.save(aiMsg);

        // Check if should escalate to ticket
        if (shouldEscalateToTicket(aiResponse)) {
            escalateToTicket(conversation, userMessage);
        }

        return aiResponse;
    }

    /**
     * Get conversation history
     */
    public List<ChatMessage> getConversationHistory(String sessionId) {
        ChatConversation conversation = conversationRepository.findBySessionId(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Conversation not found"));
        return messageRepository.findByConversationOrderBySentAtAsc(conversation);
    }

    /**
     * Get AI response from OpenAI or Gemini
     */
    private String getAiResponse(String userMessage, ChatConversation conversation) {
        try {
            log.info("Getting AI response for message: {}", userMessage);
            log.info("OpenAI API key empty: {}", openaiApiKey.isEmpty());
            log.info("Gemini API key empty: {}", geminiApiKey.isEmpty());
            
            if (!openaiApiKey.isEmpty()) {
                log.info("Using OpenAI API");
                return getOpenAiResponse(userMessage);
            } else if (!geminiApiKey.isEmpty()) {
                log.info("Using Gemini API");
                return getGeminiResponse(userMessage, conversation);
            } else {
                log.info("Using mock response - no API keys available");
                return getMockResponse(userMessage);
            }
        } catch (Exception ex) {
            log.error("AI API call failed", ex);
            return "Je suis désolé, je rencontre des difficultés techniques. Un agent va vous contacter prochainement.";
        }
    }

    /**
     * Get response from OpenAI API
     */
    private String getOpenAiResponse(String userMessage) {
        Map<String, Object> requestBody = Map.of(
            "model", "gpt-3.5-turbo",
            "messages", List.of(
                Map.of("role", "system", "content", "Tu es un assistant de support client pour SmartHelp. Réponds de manière professionnelle et utile. Si tu ne peux pas résoudre le problème, suggère de créer un ticket."),
                Map.of("role", "user", "content", userMessage)
            ),
            "max_tokens", 150
        );

        try {
            Map<String, Object> response = webClient.post()
                    .uri("https://api.openai.com/v1/chat/completions")
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + openaiApiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");
            Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
            return (String) message.get("content");
        } catch (Exception ex) {
            log.error("OpenAI API error", ex);
            return getMockResponse(userMessage);
        }
    }

    /**
     * Get response from Gemini API
     */
    private String getGeminiResponse(String userMessage, ChatConversation conversation) {
        String systemPrompt = "Tu es un assistant de support client professionnel pour SmartHelp. " +
                "Tu dois répondre de manière utile et professionnelle en français. " +
                "Si tu ne peux pas résoudre le problème directement, suggère de créer un ticket de support. " +
                "Sois toujours poli et serviable.";
        
        // Build conversation history
        List<ChatMessage> conversationHistory = messageRepository.findByConversationOrderBySentAtAsc(conversation);
        List<Map<String, Object>> contents = new ArrayList<>();
        
        // Add system prompt
        contents.add(Map.of("parts", List.of(Map.of("text", systemPrompt))));
        
        // Add conversation history (excluding the current user message which is already saved)
        for (ChatMessage msg : conversationHistory) {
            if (msg.getSender() == MessageSender.USER) {
                contents.add(Map.of("parts", List.of(Map.of("text", msg.getContent()))));
            } else if (msg.getSender() == MessageSender.BOT) {
                contents.add(Map.of("parts", List.of(Map.of("text", msg.getContent()))));
            }
        }
        
        Map<String, Object> requestBody = Map.of(
            "contents", contents,
            "generationConfig", Map.of(
                "temperature", 0.7,
                "topK", 40,
                "topP", 0.95,
                "maxOutputTokens", 1024
            )
        );

        try {
            Map<String, Object> response = webClient.post()
                    .uri("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + geminiApiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
            if (candidates != null && !candidates.isEmpty()) {
                Map<String, Object> candidate = (Map<String, Object>) candidates.get(0);
                Map<String, Object> content = (Map<String, Object>) candidate.get("content");
                List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                return (String) parts.get(0).get("text");
            } else {
                log.warn("No candidates in Gemini response");
                return getMockResponse(userMessage);
            }
        } catch (Exception ex) {
            log.error("Gemini API error", ex);
            return getMockResponse(userMessage);
        }
    }

    /**
     * Mock response for testing without API keys
     */
    private String getMockResponse(String userMessage) {
        String lower = userMessage.toLowerCase();
        
        // Réponses spécifiques pour différents types de questions
        if (lower.contains("mot de passe") || lower.contains("password") || lower.contains("oublié")) {
            return "Pour réinitialiser votre mot de passe, cliquez sur 'Mot de passe oublié' sur la page de connexion. Vous recevrez un email avec un lien de réinitialisation dans quelques minutes.";
        } else if (lower.contains("commande") || lower.contains("order") || lower.contains("suivre")) {
            return "Pour suivre votre commande, connectez-vous à votre compte et consultez la section 'Mes commandes'. Vous pouvez aussi utiliser le numéro de commande pour un suivi en temps réel.";
        } else if (lower.contains("remboursement") || lower.contains("refund") || lower.contains("rembourser")) {
            return "Les demandes de remboursement sont traitées sous 5-7 jours ouvrables. Souhaitez-vous que je crée un ticket pour votre demande de remboursement?";
        } else if (lower.contains("compte") || lower.contains("account") || lower.contains("profil")) {
            return "Pour gérer votre compte, connectez-vous et accédez à la section 'Mon profil'. Vous pouvez modifier vos informations personnelles, changer votre mot de passe et consulter vos commandes.";
        } else if (lower.contains("facture") || lower.contains("invoice") || lower.contains("facturation")) {
            return "Vos factures sont disponibles dans votre espace client. Connectez-vous et allez dans 'Mes factures' pour télécharger ou consulter vos documents.";
        } else if (lower.contains("produit") || lower.contains("product") || lower.contains("article")) {
            return "Je peux vous aider à trouver des informations sur nos produits. Pouvez-vous me donner plus de détails sur le produit qui vous intéresse?";
        } else if (lower.contains("livraison") || lower.contains("delivery") || lower.contains("expédition")) {
            return "Nos délais de livraison varient selon votre localisation. La livraison standard prend 3-5 jours ouvrables. Souhaitez-vous vérifier le statut d'une commande spécifique?";
        } else if (lower.contains("prix") || lower.contains("price") || lower.contains("tarif") || lower.contains("coût")) {
            return "Les prix de nos services sont disponibles sur notre site. Pour obtenir un devis personnalisé, je peux créer un ticket pour qu'un de nos conseillers vous contacte.";
        } else if (lower.contains("aide") || lower.contains("help") || lower.contains("assistance") || lower.contains("support")) {
            return "Je suis là pour vous aider! Je peux vous assister avec vos commandes, votre compte, la facturation et bien d'autres sujets. Que puis-je faire pour vous aujourd'hui?";
        } else if (lower.contains("bonjour") || lower.contains("hello") || lower.contains("salut")) {
            return "Bonjour! Je suis l'assistant virtuel de SmartHelp. Comment puis-je vous aider aujourd'hui? Je peux vous aider avec vos commandes, votre compte, la facturation et bien d'autres sujets.";
        } else if (lower.contains("merci") || lower.contains("thanks") || lower.contains("au revoir")) {
            return "De rien! C'était un plaisir de vous aider. N'hésitez pas à revenir si vous avez d'autres questions. Bonne journée!";
        } else if (lower.contains("problème") || lower.contains("problem") || lower.contains("erreur") || lower.contains("bug")) {
            return "Je comprends que vous rencontrez un problème. Pour vous aider au mieux, pouvez-vous me donner plus de détails sur ce qui se passe? Je pourrai alors vous proposer une solution ou créer un ticket de support.";
        } else if (lower.contains("ticket") || lower.contains("créer") || lower.contains("support")) {
            return "Je vais créer un ticket de support pour vous. Un de nos agents vous contactera dans les plus brefs délais. Pouvez-vous me donner plus de détails sur votre demande?";
        } else {
            return "Je comprends votre question. Pour vous offrir la meilleure assistance possible, je peux créer un ticket qui sera traité par notre équipe d'experts. Souhaitez-vous que je procède? Sinon, pouvez-vous reformuler votre question?";
        }
    }

    /**
     * Check if conversation should be escalated to ticket
     */
    private boolean shouldEscalateToTicket(String aiResponse) {
        return aiResponse.toLowerCase().contains("ticket") || 
               aiResponse.toLowerCase().contains("équipe") ||
               aiResponse.toLowerCase().contains("agent");
    }

    /**
     * Escalate conversation to ticket
     */
    @Transactional
    private void escalateToTicket(ChatConversation conversation, String userMessage) {
        if (Boolean.TRUE.equals(conversation.getEscalatedToTicket())) return;
        
        try {
            // Create ticket from conversation
            Ticket ticket = new Ticket(
                "Support via Chat - " + LocalDateTime.now().toString().substring(0, 16),
                "Demande créée automatiquement depuis le chat:\n\n" + userMessage,
                conversation.getUser()
            );
            ticket.setCreatedByChatbot(true);
            
            ticketRepository.save(ticket);
            
            conversation.setEscalatedToTicket(true);
            conversation.setEscalatedTicket(ticket);
            conversationRepository.save(conversation);
            
        } catch (Exception ex) {
            log.error("Failed to escalate to ticket", ex);
        }
    }

    /**
     * Get current authenticated user or create anonymous user
     */
    private User getCurrentUserOrCreateAnonymous() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null || "anonymousUser".equals(auth.getName())) {
            // Create or get anonymous user for public chat
            return userRepository.findByUsername("anonymous")
                    .orElseGet(() -> {
                        User anonymousUser = new User();
                        anonymousUser.setUsername("anonymous");
                        anonymousUser.setEmail("anonymous@smarthelp.com");
                        anonymousUser.setFirstName("Anonymous");
                        anonymousUser.setLastName("User");
                        anonymousUser.setRole(Role.CLIENT);
                        anonymousUser.setIsActive(true);
                        return userRepository.save(anonymousUser);
                    });
        }
        return userRepository.findByUsername(auth.getName()).orElseThrow();
    }
}
