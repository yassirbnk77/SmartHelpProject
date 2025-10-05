package com.smarthelp.dto.ticket;

import com.smarthelp.model.Priority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * DTO for creating a new ticket
 * 
 * @author SmartHelp Team
 */
public record CreateTicketRequest(
        @NotBlank(message = "Title is required")
        @Size(max = 200, message = "Title must not exceed 200 characters")
        String title,
        
        @NotBlank(message = "Description is required")
        String description,
        
        @NotNull(message = "Priority is required")
        Priority priority
) {}
