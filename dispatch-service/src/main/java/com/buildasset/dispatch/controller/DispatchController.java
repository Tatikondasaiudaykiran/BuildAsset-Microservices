package com.buildasset.dispatch.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.buildasset.dispatch.entity.Dispatch;
import com.buildasset.dispatch.service.DispatchService;

@RestController
@RequestMapping("/dispatches")
public class DispatchController {

    private final DispatchService service;

    public DispatchController(DispatchService service) {
        this.service = service;
    }

    @GetMapping
    public List<Dispatch> getAllDispatches() {
        return service.getAllDispatches();
    }

    @GetMapping("/{id}")
    public Dispatch getDispatchById(@PathVariable("id") Long id) {
        return service.getDispatchById(id);
    }

    @PostMapping
    public Dispatch addDispatch(@RequestBody Dispatch dispatch) {
        return service.addDispatch(dispatch);
    }

    @PutMapping("/{id}")
    public Dispatch updateDispatch(
            @PathVariable("id") Long id,
            @RequestBody Dispatch dispatch) {

        return service.updateDispatch(id, dispatch);
    }

    @DeleteMapping("/{id}")
    public void deleteDispatch(@PathVariable("id") Long id) {
        service.deleteDispatch(id);
    }
}