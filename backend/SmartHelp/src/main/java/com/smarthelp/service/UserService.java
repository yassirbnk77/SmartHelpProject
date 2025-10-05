package com.smarthelp.service;

import com.smarthelp.dto.user.CreateUserRequest;
import com.smarthelp.dto.user.UpdateUserRequest;
import com.smarthelp.dto.user.UserResponse;
import com.smarthelp.model.Role;
import com.smarthelp.model.User;
import com.smarthelp.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * User management service
 * 
 * @author SmartHelp Team
 */
@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Get all users
     */
    public List<UserResponse> getAll() {
        return userRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get user by ID
     */
    public UserResponse getById(Long id) {
        return userRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    /**
     * Create new user
     */
    @Transactional
    public UserResponse create(CreateUserRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new IllegalArgumentException("Username already exists");
        }
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email already exists");
        }
        
        Role role = request.role() != null ? request.role() : Role.CLIENT;
        User user = new User(
                request.username(), 
                request.email(), 
                passwordEncoder.encode(request.password()), 
                request.firstName(), 
                request.lastName(), 
                role
        );
        userRepository.save(user);
        return toResponse(user);
    }

    /**
     * Update existing user
     */
    @Transactional
    public UserResponse update(Long id, UpdateUserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        
        if (request.email() != null) user.setEmail(request.email());
        if (request.firstName() != null) user.setFirstName(request.firstName());
        if (request.lastName() != null) user.setLastName(request.lastName());
        if (request.role() != null) user.setRole(request.role());
        if (request.active() != null) user.setIsActive(request.active());
        if (request.password() != null && !request.password().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.password()));
        }
        
        return toResponse(user);
    }

    /**
     * Delete user
     */
    @Transactional
    public void delete(Long id) {
        userRepository.deleteById(id);
    }

    /**
     * Convert entity to response DTO
     */
    private UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(), 
                user.getUsername(), 
                user.getEmail(), 
                user.getFirstName(), 
                user.getLastName(), 
                user.getRole(), 
                Boolean.TRUE.equals(user.getIsActive())
        );
    }
}
