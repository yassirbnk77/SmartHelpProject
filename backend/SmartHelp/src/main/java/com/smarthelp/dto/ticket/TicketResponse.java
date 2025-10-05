package com.smarthelp.dto.ticket;

import com.smarthelp.model.Priority;
import com.smarthelp.model.TicketStatus;

/**
 * DTO for ticket response
 * 
 * @author SmartHelp Team
 */
public record TicketResponse(
        Long id,
        String title,
        String description,
        TicketStatus status,
        Priority priority,
        Long clientId,
        Long assignedAgentId
) {}
