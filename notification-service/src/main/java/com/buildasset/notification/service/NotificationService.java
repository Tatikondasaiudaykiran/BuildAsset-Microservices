
package com.buildasset.notification.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.buildasset.notification.entity.Notification;
import com.buildasset.notification.repository.NotificationRepository;

@Service
public class NotificationService {

    private final NotificationRepository repository;

    public NotificationService(NotificationRepository repository) {
        this.repository = repository;
    }

    public Notification createNotification(Notification notification) {
        notification.setStatus("UNREAD");
        notification.setCreatedAt(LocalDateTime.now());

        return repository.save(notification);
    }

    public List<Notification> getAllNotifications() {
        return repository.findAll();
    }

    public Notification getNotificationById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public List<Notification> getNotificationsByContractorId(Long contractorId) {
        return repository.findByContractorId(contractorId);
    }

    public List<Notification> getNotificationsByStatus(String status) {
        return repository.findByStatus(status);
    }

    public Notification markAsRead(Long id) {
        Notification notification = getNotificationById(id);

        if (notification != null) {
            notification.setStatus("READ");
            return repository.save(notification);
        }

        return null;
    }

    public void deleteNotification(Long id) {
        repository.deleteById(id);
    }
}
