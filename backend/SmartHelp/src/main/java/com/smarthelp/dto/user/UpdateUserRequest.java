package com.smarthelp.dto.user;

import com.smarthelp.model.Role;
import jakarta.validation.constraints.Email;

/**
 * DTO for updating an existing user
 * 
 * @author SmartHelp Team
 */
public record UpdateUserRequest(
        @Email(message = "Email should be valid")
        String email,
        
        String firstName,
        String lastName,
        Role role,
        Boolean active,
        String password
) {}
