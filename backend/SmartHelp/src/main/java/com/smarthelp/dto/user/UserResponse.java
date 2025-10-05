package com.smarthelp.dto.user;

import com.smarthelp.model.Role;

/**
 * DTO for user response
 * 
 * @author SmartHelp Team
 */
public record UserResponse(
        Long id,
        String username,
        String email,
        String firstName,
        String lastName,
        Role role,
        boolean active
) {}
