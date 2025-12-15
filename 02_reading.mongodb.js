use ('ecommerce')
db.products.find({"name":"Wireless Mouse"})

db.products.find({category:"Electronics"})

db.products.find({price:{$gt:1000}}) // product whose price is greater than 1000

db.products.find({price:{$gte:1000,$lte:50000}}) // product whose price is greater than equal to 1000 and less than equal to 50000


db.products.find({$or : [{category:"Electronics"},{stock:{$lt:50}}]})

// when we dont't want to see the _id's
db.products.find({},{name:1,price:1,_id:0})

// Pagination through limits
db.products.find().sort({price:-1}).limit(2) // 2 products in descending price order


db.products.find().sort({price:-1}).limit(1) // top price order

db.products.find().sort({price:-1}).skip(1).limit(10) // top 10 price order skipping first one
