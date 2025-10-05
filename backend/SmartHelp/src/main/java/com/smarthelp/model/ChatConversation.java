package com.smarthelp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Set;

@Entity
@Table(name = "chat_conversations")
public class ChatConversation {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Column(name = "session_id", nullable = false, unique = true)
    private String sessionId;
    
    @Column(name = "started_at", nullable = false)
    private LocalDateTime startedAt;
    
    @Column(name = "ended_at")
    private LocalDateTime endedAt;
    
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;
    
    @Column(name = "resolved_by_bot", nullable = false)
    private Boolean resolvedByBot = false;
    
    @Column(name = "escalated_to_ticket", nullable = false)
    private Boolean escalatedToTicket = false;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "escalated_ticket_id")
    private Ticket escalatedTicket;
    
    @OneToMany(mappedBy = "conversation", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<ChatMessage> messages;
    
    public ChatConversation() {
        this.startedAt = LocalDateTime.now();
    }
    
    public ChatConversation(User user, String sessionId) {
        this();
        this.user = user;
        this.sessionId = sessionId;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    
    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    
    public LocalDateTime getStartedAt() { return startedAt; }
    public void setStartedAt(LocalDateTime startedAt) { this.startedAt = startedAt; }
    
    public LocalDateTime getEndedAt() { return endedAt; }
    public void setEndedAt(LocalDateTime endedAt) { this.endedAt = endedAt; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public Boolean getResolvedByBot() { return resolvedByBot; }
    public void setResolvedByBot(Boolean resolvedByBot) { this.resolvedByBot = resolvedByBot; }
    
    public Boolean getEscalatedToTicket() { return escalatedToTicket; }
    public void setEscalatedToTicket(Boolean escalatedToTicket) { this.escalatedToTicket = escalatedToTicket; }
    
    public Ticket getEscalatedTicket() { return escalatedTicket; }
    public void setEscalatedTicket(Ticket escalatedTicket) { this.escalatedTicket = escalatedTicket; }
    
    public Set<ChatMessage> getMessages() { return messages; }
    public void setMessages(Set<ChatMessage> messages) { this.messages = messages; }
}
