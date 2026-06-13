package com.upiiz.ajax.controllers;

import com.upiiz.ajax.entities.MascotaEntity;
import com.upiiz.ajax.services.MascotaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@Controller
public class MascotaController {

    
    @Autowired
    private MascotaService mascotaService;

    
    @GetMapping("/mascotas")
    public String mascotas(){
        
        return "mascotas"; 
    }


    // R - Leer - Listado de Mascotas usando AJAX
    @GetMapping("/api/mascotas")
    @ResponseBody
    public ResponseEntity<List<MascotaEntity>> listadoMascotasAJAX(){
        return ResponseEntity.ok(mascotaService.listado());
    }

    // R - Leer - Una mascota por su id
    @GetMapping("/api/mascotas/{id}")
    @ResponseBody
    public ResponseEntity<Optional<MascotaEntity>> mascotaByIdAJAX(@PathVariable Long id){
        return ResponseEntity.ok(mascotaService.mascotaPorId(id));
    }

    // C - Crear - Agregar mascota usando AJAX
    @PostMapping("/api/mascotas")
    @ResponseBody
    public ResponseEntity<MascotaEntity> crearMascotaAJAX(@RequestBody MascotaEntity mascota){
        return ResponseEntity.ok(mascotaService.agregarMascota(mascota));
    }

    // U - Update - Actualizar mascota usando AJAX
    @PutMapping("/api/mascotas/{id}")
    @ResponseBody
    public ResponseEntity<MascotaEntity> actualizarMascotaAJAX(@PathVariable Long id, @RequestBody MascotaEntity mascota){
        return ResponseEntity.ok(mascotaService.actualizarMascota(id, mascota));
    }

    // D - Delete - Eliminar mascota usando AJAX
    @DeleteMapping("/api/mascotas/{id}")
    @ResponseBody
    public void eliminarMascotaAJAX(@PathVariable Long id){
        mascotaService.eliminarMascota(id);
    }
}