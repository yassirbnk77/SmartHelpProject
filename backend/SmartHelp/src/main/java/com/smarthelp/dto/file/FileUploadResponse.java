package com.smarthelp.dto.file;

/**
 * DTO for file upload response
 * 
 * @author SmartHelp Team
 */
public record FileUploadResponse(
        String fileName,
        String originalName,
        String size
) {}
