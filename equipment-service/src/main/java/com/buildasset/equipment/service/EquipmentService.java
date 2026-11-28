package com.buildasset.equipment.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.buildasset.equipment.entity.Equipment;
import com.buildasset.equipment.repository.EquipmentRepository;

@Service
public class EquipmentService {

    private final EquipmentRepository repository;

    public EquipmentService(EquipmentRepository repository) {
        this.repository = repository;
    }

    public List<Equipment> getAllEquipment() {
        return repository.findAll();
    }

    public Equipment getEquipmentById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Equipment addEquipment(Equipment equipment) {
        return repository.save(equipment);
    }

    public Equipment updateEquipment(Long id, Equipment equipment) {
        equipment.setId(id);
        return repository.save(equipment);
    }

    public void deleteEquipment(Long id) {
        repository.deleteById(id);
    }
}