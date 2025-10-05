package com.smarthelp.service;

import com.smarthelp.model.Ticket;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

/**
 * Email notification service for tickets
 * 
 * @author SmartHelp Team
 */
@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String fromEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    /**
     * Send notification when a ticket is created
     */
    public void notifyTicketCreated(Ticket ticket) {
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setFrom(fromEmail);
            msg.setTo(ticket.getClient().getEmail());
            msg.setSubject("[SmartHelp] Ticket créé #" + ticket.getId());
            msg.setText("Bonjour " + ticket.getClient().getFirstName() + ",\n\n" +
                    "Votre ticket a été créé avec succès:\n" +
                    "Titre: " + ticket.getTitle() + "\n" +
                    "Statut: " + ticket.getStatus() + "\n\n" +
                    "Cordialement,\nL'équipe SmartHelp");
            mailSender.send(msg);
        } catch (Exception ex) {
            log.warn("Email notification failed: {}", ex.getMessage());
        }
    }

    /**
     * Send notification when a ticket is resolved
     */
    public void notifyTicketResolved(Ticket ticket) {
        try {
            if (ticket.getClient() == null) return;
            
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setFrom(fromEmail);
            msg.setTo(ticket.getClient().getEmail());
            msg.setSubject("[SmartHelp] Ticket mis à jour #" + ticket.getId());
            msg.setText("Bonjour " + ticket.getClient().getFirstName() + ",\n\n" +
                    "Votre ticket est désormais au statut: " + ticket.getStatus() + "\n\n" +
                    "Cordialement,\nL'équipe SmartHelp");
            mailSender.send(msg);
        } catch (Exception ex) {
            log.warn("Email notification failed: {}", ex.getMessage());
        }
    }
}
