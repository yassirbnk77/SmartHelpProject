package com.smarthelp.repository;

import com.smarthelp.model.ChatMessage;
import com.smarthelp.model.ChatConversation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findByConversationOrderBySentAtAsc(ChatConversation conversation);
}
