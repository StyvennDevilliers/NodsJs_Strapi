var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/marque', async function(req, res, next) {
  const reponse = await fetch('http://localhost:1337/api/Marques').then(res => res.json()).then(marques=>{
    console.log(marques);
    res.render('object', { objects: marques,title: 'Marques' });
  });

})
module.exports = router;
