db.productos.insertOne({
  nombre: "Tablet X",
  categoria: "Electrónicos",
  precio: 900,
  stock: 30
});

db.productos.find().limit(5);

db.productos.updateOne(
  { nombre: "Producto 10" },
  { $set: { precio: 999 } }
);

db.productos.deleteOne({ nombre: "Producto 20" });