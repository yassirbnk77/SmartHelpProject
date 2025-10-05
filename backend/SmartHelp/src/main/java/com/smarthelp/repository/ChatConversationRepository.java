package com.smarthelp.repository;

import com.smarthelp.model.ChatConversation;
import com.smarthelp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ChatConversationRepository extends JpaRepository<ChatConversation, Long> {
    Optional<ChatConversation> findBySessionId(String sessionId);
    long countByUserAndResolvedByBotTrue(User user);
}
