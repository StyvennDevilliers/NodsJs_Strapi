var express = require('express');
var router = express.Router();

const strapiUrl = 'http://localhost:1337/api';



router.get('/', async function(req, res, next) {
  try {
    const response = await fetch('http://localhost:1337/api/Modeles?populate=*');

    const result = await response.json();
    if (!Array.isArray(result.data)) {
      throw new Error('La réponse de Strapi ne contient pas de liste de modèles.');
    }

    const models = result.data;
    res.render('voitures', { models });
  } catch (error) {
    next(error);
  }
});
router.get('/modele', async function(req, res, next) {
  try {
    const response = await fetch('http://localhost:1337/api/Modeles?populate=*');

    const result = await response.json();
    if (!Array.isArray(result.data)) {
      throw new Error('La réponse de Strapi ne contient pas de liste de modèles.');
    }

    const models = result.data;
    res.render('voitures', { models });
  } catch (error) {
    next(error);
  }
});

router.get('/marque', async function(req, res, next) {
  try {
    const response = await fetch('http://localhost:1337/api/Marques?populate=*');

    const result = await response.json();
    if (!Array.isArray(result.data)) {
      throw new Error('La réponse de Strapi ne contient pas de liste de marques.');
    }

    const brands = result.data;
    res.render('marques', { brands });
  } catch (error) {
    next(error);
  }
});

router.get('/energies', async function(req, res, next) {
  try {
    const response = await fetch('http://localhost:1337/api/Energies?populate=*');

    const result = await response.json();
    if (!Array.isArray(result.data)) {
      throw new Error('La réponse de Strapi ne contient pas de liste d’énergies.');
    }

    const energies = result.data;
    res.render('energies', { energies });
  } catch (error) {
    next(error);
  }
});

router.get('/ajouter_voiture', async function(req, res, next) {
  try {
    const energies = await fetch('http://localhost:1337/api/Energies?populate=*');
    const brands = await fetch('http://localhost:1337/api/Marques?populate=*');
    res.render('ajouter_voiture', { brands, energies, error: null });
  } catch (error) {
    next(error);
  }
});
router.get('/ajouter_marque', async function(req, res) {
  res.render('ajouter_marque',  { error: null });
})
router.post('/ajouter_marque', async function(req, res) {
  const {Name,Description} = req.body;
  console.log(Name,Description);
  var v = JSON.stringify({data:
      {
        Name:Name,
        Description:Description
      }
  })
  await fetch('http://localhost:1337/api/Marques',{
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({data:
          {
            Name:Name,
            Description:Description
          }
    })
  }).then(
      res.redirect(`/marque`))
      .catch((error) => {
        console.error(error);
  })

});

router.get('/ajouter_energie', function(req, res) {
  res.render('ajouter_energie', { error: null });
});

router.post('/ajouter_energie', async function(req, res) {
  const {Name,Description} = req.body;
  console.log(Name,Description);
  var v = JSON.stringify({data:
        {
          Name:Name,
          Description:Description
        }
  })
  await fetch('http://localhost:1337/api/Energies',{
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({data:
          {
            Name:Name,
            Description:Description
          }
    })
  }).then(
      res.redirect(`/energies`))
      .catch((error) => {
        console.error(error);
      })
});

router.post('/ajouter_voiture', async function(req, res, next) {

});

router.post('/ajouter_marque', async function(req, res, next) {

});

router.post('/ajouter_energie', async function(req, res, next) {

});

module.exports = router;
