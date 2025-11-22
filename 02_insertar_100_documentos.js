for (let i = 1; i <= 100; i++) {
  db.productos.insertOne({
    nombre: "Producto " + i,
    categoria: i % 2 === 0 ? "Electrónicos" : "Hogar",
    precio: Math.floor(Math.random() * 500) + 50,
    stock: Math.floor(Math.random() * 100),
    descripcion: "Descripción del producto " + i,
    caracteristicas: {
      marca: "Marca " + i,
      garantia: i % 3 === 0 ? "12 meses" : "6 meses"
    },
    fecha_ingreso: new Date(),
    valoraciones: [
      { usuario: "UserA", puntuacion: Math.floor(Math.random() * 5) + 1 },
      { usuario: "UserB", puntuacion: Math.floor(Math.random() * 5) + 1 }
    ]
  });
}