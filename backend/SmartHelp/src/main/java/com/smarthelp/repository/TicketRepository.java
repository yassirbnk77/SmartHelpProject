package com.smarthelp.repository;

import com.smarthelp.model.Ticket;
import com.smarthelp.model.TicketStatus;
import com.smarthelp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {
    List<Ticket> findByClient(User client);
    List<Ticket> findByAssignedAgent(User agent);
    long countByStatus(TicketStatus status);
}
