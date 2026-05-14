let Nombre=document.getElementById("N")
let Correo=document.getElementById("C")
let Comentario=document.getElementById("c")
let Boton=document.getElementById("B")
let m

Boton.addEventListener("click",funcion)

function funcion(){

    if(Nombre.value==""||Correo.value==""||Comentario.value==""){
        alert("Algun campo esta vacio")
    }else{
        alert("Formulario enviado")
    }
}