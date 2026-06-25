const mensaje = "el cerebro del sistema esta en linea";
       console.log(mensaje);
       const miBoton = document.getElementById("boton-accion");
       function cambiarColorDeFondo(evento) {
        evento.preventDefault();
        if (document.body.style.backgroundColor === "rgb(128, 0, 0)") {
         document.body.style.backgroundColor = "#0b0f19";
       } else {
        document.body.style.backgroundColor ="#800000";
       }
    }
    miBoton.addEventListener("click", cambiarColorDeFondo);
    for (let ronda = 1; ronda <= 3; ronda++) {
      console.log("cargando modulo del sistema... Ronda " + ronda);
    }