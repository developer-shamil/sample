var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  let products = [
    {
      Image:"https://suprememobiles.in/cdn/shop/files/OppoA35gphoneExperiencethespeedof5G.webp?v=1739773740",
      name:"OPPO A3 5G",
      category:"Mobile",
      discription:"OPPO A3 5G 128 GB (Nebula Red, 6GB RAM)"
    },
    {
      Image:"https://vasanthandco.in/UploadedFiles/productimages/20240622113325-61p9OByM1kL._SX679_.jpg",
      name:"Vivo Y200e 5G",
      category:"Mobile",
      discription:"Vivo Y200e 5G 128 GB (Saffron Delight, 6 GB RAM)"
    },
    {
      Image:"https://suprememobiles.in/cdn/shop/files/RedmiNote145G-MystiqueWhite.png?v=1733893192",
      name:"Redmi Note 14 5G",
      category:"Mobile",
      discription:"Redmi Note 14 5G (8GB RAM, 256GB, Mostique White)"
    },
    {
      Image:"https://jamesandco.in/wp-content/uploads/2024/09/Vivo-Y28s-5G-494421915-i-1-1200Wx1200H.jpeg",
      name:"Vivo Y28 5G",
      category:"Mobile",
      discription:"Vivo Y28 Latest 5G (6GB RAM, 128GB)"
    },
        {
      Image:"https://vasanthandco.in/UploadedFiles/productimages/20240622113325-61p9OByM1kL._SX679_.jpg",
      name:"Vivo Y200e 5G",
      category:"Mobile",
      discription:"Vivo Y200e 5G 128 GB (Saffron Delight, 6 GB RAM)"
    }
  ]
  res.render('index', { products,admin:true });
});

module.exports = router;
