function comprar(producto) {

    const numero = "8496538365";

    const mensaje =
        "Hola, quiero comprar: " + producto;

    const url =
        "https://wa.me/" +
        numero +
        "?text=" +
        encodeURIComponent(mensaje);

    window.open(url, "_blank");
}
