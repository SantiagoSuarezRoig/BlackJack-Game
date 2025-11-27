let EnterInicio = (event) =>{
    if (event.key =='Enter') apareceNombre()
}







function apareceNombre() {
    let nombre = document.getElementById('input').value
    let advertenciaInicioRL = document.getElementById("AdvertenciaInicio")
    if(nombre === ""){
        advertenciaInicioRL.textContent = "Nombre Invalido"
        return
    }else
    localStorage.setItem("NombrePlayer",nombre)
    window.location.href = "blackjack.html"
}