package com.smarthelp.model;

public enum MessageSender {
    USER("User"),
    BOT("Bot");
    
    private final String displayName;
    
    MessageSender(String displayName) {
        this.displayName = displayName;
    }
    
    public String getDisplayName() {
        return displayName;
    }
}
