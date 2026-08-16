function comprar(producto) {

    const numero = "18090000000";

    const mensaje =
        "Hola, quiero comprar: " + producto;

    const url =
        "https://wa.me/" +
        numero +
        "?text=" +
        encodeURIComponent(mensaje);

    window.open(url, "_blank");
}