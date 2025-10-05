package com.smarthelp.dto.ticket;

import com.smarthelp.model.Priority;
import com.smarthelp.model.TicketStatus;
import jakarta.validation.constraints.Size;

/**
 * DTO for updating an existing ticket
 * 
 * @author SmartHelp Team
 */
public record UpdateTicketRequest(
        @Size(max = 200, message = "Title must not exceed 200 characters")
        String title,
        
        String description,
        Priority priority,
        TicketStatus status,
        Long assignedAgentId
) {}
