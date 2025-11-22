db.productos.find({ precio: { $gt: 300 } });

db.productos.find({
  categoria: "Electrónicos",
  stock: { $lt: 20 }
});

db.productos.find({
  nombre: { $regex: "5" }
});

db.productos.find({
  "caracteristicas.garantia": "12 meses"
});