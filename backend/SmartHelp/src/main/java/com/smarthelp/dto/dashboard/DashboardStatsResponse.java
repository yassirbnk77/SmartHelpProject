package com.smarthelp.dto.dashboard;

/**
 * DTO for dashboard statistics response
 * 
 * @author SmartHelp Team
 */
public record DashboardStatsResponse(
        // User statistics
        long totalUsers,
        long totalClients,
        long totalAgents,
        
        // Ticket statistics
        long totalTickets,
        long openTickets,
        long inProgressTickets,
        long resolvedTickets,
        long closedTickets,
        
        // Chat statistics
        long totalConversations,
        long botResolvedConversations,
        
        // Calculated rates
        double botResolutionRate,
        double ticketResolutionRate
) {}
