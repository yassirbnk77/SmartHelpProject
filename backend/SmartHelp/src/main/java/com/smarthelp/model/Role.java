package com.smarthelp.model;

/**
 * Enumeration for user roles in the system
 * 
 * @author SmartHelp Team
 */
public enum Role {
    CLIENT("Client"),
    AGENT("Agent"),
    ADMIN("Administrator");
    
    private final String displayName;
    
    Role(String displayName) {
        this.displayName = displayName;
    }
    
    public String getDisplayName() {
        return displayName;
    }
}
