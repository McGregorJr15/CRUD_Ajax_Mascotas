// Definimos el ID de la tabla y la URL base de la API para mantener el código limpio
const TABLA_ID = '#tablaMascotas'; 
const API_URL = '/api/mascotas'; 

function listar() {
  $.ajax({
    method: "GET",
    url: API_URL,
    data: {},
    success: function (mascotas) {
      let tabla = new DataTable(TABLA_ID);
      
      mascotas.forEach(mascota => {
        // Botones con los iconos de AdminLTE (FontAwesome) mostrados en la imagen
        let botones = `<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#modal-update" onclick="identificaActualizar(${mascota.id})"><i class="fas fa-pencil-alt"></i></button>`;
        botones += ` <button type="button" class="btn btn-danger" data-toggle="modal" data-target="#modal-delete" onclick="identificaEliminar(${mascota.id})"><i class="fas fa-trash"></i></button>`;

        tabla.row
            .add([mascota.nombre, mascota.edad, botones])
            .draw()
            .node().id = 'renglon_' + mascota.id;
      });
    }
  });
}

function guardar() {
  // Recuperar datos del formulario
  let nombreMascota = document.getElementById('nombre').value;
  let edadMascota = document.getElementById("edad").value;
  let razaMascota = document.getElementById("raza").value;
  let obsMascota = document.getElementById("observaciones").value;

  // Solicitud para guardar una mascota
  $.ajax({
    method: 'POST',
    url: API_URL,
    contentType: "application/json",
    data: JSON.stringify({
        nombre: nombreMascota,
        edad: edadMascota,
        raza: razaMascota,
        observaciones: obsMascota
      }),
    success: function (mascota) {
      // Crear los botones para el nuevo registro
      let botones = `<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#modal-update" onclick="identificaActualizar(${mascota.id})"><i class="fas fa-pencil-alt"></i></button>`;
      botones += ` <button type="button" class="btn btn-danger" data-toggle="modal" data-target="#modal-delete" onclick="identificaEliminar(${mascota.id})"><i class="fas fa-trash"></i></button>`;

      // Agregar el registro directamente a la tabla
      let tabla = new DataTable(TABLA_ID);
      tabla.row
          .add([mascota.nombre, mascota.edad, botones])
          .draw()
          .node().id = 'renglon_' + mascota.id;

      alert("Mascota guardada correctamente");
      limpiarFormulario();
      $('#modal-add').modal('hide'); // Cerrar modal de inserción
    }
  });
}

function limpiarFormulario() {
  document.getElementById('nombre').value = "";
  document.getElementById('edad').value = "";
  document.getElementById('raza').selectedIndex = 0;
  document.getElementById('observaciones').value = "";
  document.getElementById('nombre').focus();
}

function identificaActualizar(id) {
  // Recuperar los datos de la mascota a editar
  $.ajax({
    method: 'GET',
    url: API_URL + "/" + id,
    data: {},
    success: function( mascota ) {
      document.getElementById('id-update').value = mascota.id;
      document.getElementById('nombre-update').value = mascota.nombre;
      document.getElementById('edad-update').value = mascota.edad;
      document.getElementById('raza-update').value = mascota.raza;
      document.getElementById('observaciones-update').value = mascota.observaciones;
    }
  });
}

function actualizar() {
  // Recuperar los datos del modal de actualización
  let idMascota = document.getElementById('id-update').value;
  let nombreMascota = document.getElementById('nombre-update').value;
  let edadMascota = document.getElementById('edad-update').value;
  let razaMascota = document.getElementById('raza-update').value;
  let obsMascota = document.getElementById('observaciones-update').value;

  $.ajax({
    method: 'PATCH', // Cambia a 'PUT' si tu backend lo requiere
    contentType: 'application/json',
    url: API_URL + "/" + idMascota,
    data: JSON.stringify({
      nombre: nombreMascota,
      edad: edadMascota,
      raza: razaMascota,
      observaciones: obsMascota
    }),
    success: function( mascota ) {
      // Editar el renglón correspondiente en la tabla sin recargar
      let tabla = new DataTable(TABLA_ID);
      var datos = tabla.row("#renglon_" + idMascota).data();
      
      datos[0] = nombreMascota; // Columna Nombre
      datos[1] = edadMascota;   // Columna Edad
      // datos[2] son los botones, los dejamos intactos
      
      tabla.row("#renglon_" + idMascota).data(datos).draw();
      
      alert('Mascota actualizada correctamente');
      $('#modal-update').modal('hide'); // Cerrar modal
    }
  });
}

function identificaEliminar(id) {
  // Recuperar nombre de la mascota para el mensaje de confirmación
  $.ajax({
    method: 'GET',
    url: API_URL + "/" + id,
    data: {},
    success: function( mascota ) {
      document.getElementById('id-delete').value = mascota.id;
      // Replicar el comportamiento de la imagen insertando el nombre
      document.getElementById('texto-confirmacion-eliminar').innerText = "¿Esta seguro de eliminar la mascota " + mascota.nombre + "?";
    }
  });
}

function eliminar() {
  const idEliminar = document.getElementById('id-delete').value;
  
  $.ajax({
    method: 'DELETE',
    url: API_URL + "/" + idEliminar,
    data: {},
    success: function( mascota ) {
      alert('Mascota eliminada');
      
      // Eliminar visualmente el renglón de la tabla
      let tabla = new DataTable(TABLA_ID);
      tabla
          .row('#renglon_' + idEliminar)
          .remove()
          .draw();
          
      $('#modal-delete').modal('hide'); // Cerrar modal
    }
  });
}
