
package com.buildasset.notification.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.buildasset.notification.entity.Notification;
import com.buildasset.notification.service.NotificationService;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "http://localhost:5173")
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    @PostMapping
    public Notification createNotification(
            @RequestBody Notification notification) {
        return service.createNotification(notification);
    }

    @GetMapping
    public List<Notification> getAllNotifications() {
        return service.getAllNotifications();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Notification> getNotificationById(
            @PathVariable Long id) {

        Notification notification = service.getNotificationById(id);

        if (notification == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(notification);
    }

    @GetMapping("/contractor/{contractorId}")
    public List<Notification> getNotificationsByContractorId(
            @PathVariable Long contractorId) {
        return service.getNotificationsByContractorId(contractorId);
    }

    @GetMapping("/status/{status}")
    public List<Notification> getNotificationsByStatus(
            @PathVariable String status) {
        return service.getNotificationsByStatus(status);
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<Notification> markAsRead(
            @PathVariable Long id) {

        Notification notification = service.markAsRead(id);

        if (notification == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(notification);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNotification(
            @PathVariable Long id) {

        service.deleteNotification(id);

        return ResponseEntity.noContent().build();
    }
}
