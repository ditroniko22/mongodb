db.productos.aggregate([
  { $group: { _id: "$categoria", promedio_precio: { $avg: "$precio" } } }
]);

db.productos.aggregate([
  { $group: { _id: "$categoria", total_productos: { $sum: 1 } } }
]);

db.productos.aggregate([
  { $group: { _id: null, stock_total: { $sum: "$stock" } } }
]);

db.productos.aggregate([
  { $unwind: "$valoraciones" },
  { $group: { _id: "$nombre", promedio_valoracion: { $avg: "$valoraciones.puntuacion" } } }
]);

db.productos.aggregate([
  { $sort: { precio: -1 } },
  { $limit: 5 }
]);