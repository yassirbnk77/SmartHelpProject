package com.smarthelp.service;

import com.smarthelp.model.Role;
import com.smarthelp.model.TicketStatus;
import com.smarthelp.repository.ChatConversationRepository;
import com.smarthelp.repository.TicketRepository;
import com.smarthelp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * Dashboard service for admin statistics
 * 
 * @author SmartHelp Team
 */
@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final TicketRepository ticketRepository;
    private final ChatConversationRepository conversationRepository;

    public DashboardService(UserRepository userRepository,
                           TicketRepository ticketRepository,
                           ChatConversationRepository conversationRepository) {
        this.userRepository = userRepository;
        this.ticketRepository = ticketRepository;
        this.conversationRepository = conversationRepository;
    }

    /**
     * Get dashboard statistics for admin
     */
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // User statistics
        long totalUsers = userRepository.count();
        long totalClients = userRepository.findAll().stream()
                .mapToLong(u -> u.getRole() == Role.CLIENT ? 1 : 0)
                .sum();
        long totalAgents = userRepository.findAll().stream()
                .mapToLong(u -> u.getRole() == Role.AGENT ? 1 : 0)
                .sum();
        
        stats.put("totalUsers", totalUsers);
        stats.put("totalClients", totalClients);
        stats.put("totalAgents", totalAgents);
        
        // Ticket statistics
        long totalTickets = ticketRepository.count();
        long openTickets = ticketRepository.countByStatus(TicketStatus.OPEN);
        long inProgressTickets = ticketRepository.countByStatus(TicketStatus.IN_PROGRESS);
        long resolvedTickets = ticketRepository.countByStatus(TicketStatus.RESOLVED);
        long closedTickets = ticketRepository.countByStatus(TicketStatus.CLOSED);
        
        stats.put("totalTickets", totalTickets);
        stats.put("openTickets", openTickets);
        stats.put("inProgressTickets", inProgressTickets);
        stats.put("resolvedTickets", resolvedTickets);
        stats.put("closedTickets", closedTickets);
        
        // Chat statistics
        long totalConversations = conversationRepository.count();
        long botResolvedConversations = conversationRepository.findAll().stream()
                .mapToLong(c -> Boolean.TRUE.equals(c.getResolvedByBot()) ? 1 : 0)
                .sum();
        
        stats.put("totalConversations", totalConversations);
        stats.put("botResolvedConversations", botResolvedConversations);
        
        // Calculate percentages
        if (totalConversations > 0) {
            double botResolutionRate = (double) botResolvedConversations / totalConversations * 100;
            stats.put("botResolutionRate", Math.round(botResolutionRate * 100.0) / 100.0);
        } else {
            stats.put("botResolutionRate", 0.0);
        }
        
        if (totalTickets > 0) {
            double ticketResolutionRate = (double) (resolvedTickets + closedTickets) / totalTickets * 100;
            stats.put("ticketResolutionRate", Math.round(ticketResolutionRate * 100.0) / 100.0);
        } else {
            stats.put("ticketResolutionRate", 0.0);
        }
        
        return stats;
    }
}
