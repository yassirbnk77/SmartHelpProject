package com.smarthelp.dto.auth;

import com.smarthelp.dto.user.UserResponse;

/**
 * DTO for user login response
 * 
 * @author SmartHelp Team
 */
public record LoginResponse(
        String token,
        UserResponse user,
        Long expiresIn
) {}
