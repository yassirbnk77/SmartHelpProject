package com.smarthelp.service;

import com.smarthelp.dto.ticket.CreateTicketRequest;
import com.smarthelp.dto.ticket.TicketResponse;
import com.smarthelp.dto.ticket.UpdateTicketRequest;
import com.smarthelp.model.*;
import com.smarthelp.repository.TicketRepository;
import com.smarthelp.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Service for ticket management operations
 * 
 * @author SmartHelp Team
 */
@Service
public class TicketService {

    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    public TicketService(TicketRepository ticketRepository, 
                        UserRepository userRepository, 
                        EmailService emailService) {
        this.ticketRepository = ticketRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    /**
     * Get tickets for current user (client)
     */
    public List<TicketResponse> myTickets() {
        User current = getCurrentUser();
        return ticketRepository.findByClient(current).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get tickets assigned to current user (agent)
     */
    public List<TicketResponse> assignedToMe() {
        User current = getCurrentUser();
        return ticketRepository.findByAssignedAgent(current).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get all tickets (admin/agent view)
     */
    public List<TicketResponse> all() {
        return ticketRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get ticket by ID
     */
    public TicketResponse get(Long id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Ticket not found"));
        return toResponse(ticket);
    }

    /**
     * Create new ticket
     */
    @Transactional
    public TicketResponse create(CreateTicketRequest request) {
        User client = getCurrentUser();
        Ticket ticket = new Ticket(request.title(), request.description(), client);
        ticket.setPriority(request.priority());
        
        // Auto-assign if possible
        autoAssignIfPossible(ticket);
        
        ticketRepository.save(ticket);
        emailService.notifyTicketCreated(ticket);
        
        return toResponse(ticket);
    }

    /**
     * Update existing ticket
     */
    @Transactional
    public TicketResponse update(Long id, UpdateTicketRequest request) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Ticket not found"));
        
        if (request.title() != null) ticket.setTitle(request.title());
        if (request.description() != null) ticket.setDescription(request.description());
        if (request.priority() != null) ticket.setPriority(request.priority());
        if (request.status() != null) ticket.setStatus(request.status());
        
        if (request.assignedAgentId() != null) {
            User agent = userRepository.findById(request.assignedAgentId())
                    .orElseThrow(() -> new IllegalArgumentException("Agent not found"));
            ticket.setAssignedAgent(agent);
            ticket.setAutoAssigned(false);
        }
        
        if (ticket.getStatus() == TicketStatus.RESOLVED || ticket.getStatus() == TicketStatus.CLOSED) {
            emailService.notifyTicketResolved(ticket);
        }
        
        return toResponse(ticket);
    }

    /**
     * Delete ticket
     */
    @Transactional
    public void delete(Long id) {
        ticketRepository.deleteById(id);
    }

    /**
     * Auto-assign ticket to available agent
     */
    private void autoAssignIfPossible(Ticket ticket) {
        Optional<User> agent = userRepository.findAll().stream()
                .filter(u -> u.getRole() == Role.AGENT && Boolean.TRUE.equals(u.getIsActive()))
                .findFirst();
        
        agent.ifPresent(u -> {
            ticket.setAssignedAgent(u);
            ticket.setAutoAssigned(true);
        });
    }

    /**
     * Get current authenticated user
     */
    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) {
            throw new IllegalStateException("No authenticated user");
        }
        return userRepository.findByUsername(auth.getName()).orElseThrow();
    }

    /**
     * Convert entity to response DTO
     */
    private TicketResponse toResponse(Ticket ticket) {
        Long assignedId = ticket.getAssignedAgent() != null ? ticket.getAssignedAgent().getId() : null;
        return new TicketResponse(
                ticket.getId(),
                ticket.getTitle(),
                ticket.getDescription(),
                ticket.getStatus(),
                ticket.getPriority(),
                ticket.getClient().getId(),
                assignedId
        );
    }
}
