var express = require('express');
var router = express.Router();

const strapiUrl = 'http://localhost:1337/api';



router.get('/', async function(req, res, next) {
  try {
    const response = await fetch(strapiUrl + '/Modeles?populate=*');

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
    const response = await fetch(strapiUrl + '/Modeles?populate=*');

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
    const response = await fetch(strapiUrl + '/Marques?populate=*');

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
    const response = await fetch(strapiUrl + '/Energies?populate=*');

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
    const [energyResponse, brandResponse] = await Promise.all([
      fetch(strapiUrl + '/Energies?populate=*'),
      fetch(strapiUrl + '/Marques?populate=*')
    ]);
    const [energyResult, brandResult] = await Promise.all([
      energyResponse.json(),
      brandResponse.json()
    ]);

    if (!Array.isArray(energyResult.data) || !Array.isArray(brandResult.data)) {
      throw new Error('La réponse de Strapi ne contient pas de liste de marques ou d’énergies.');
    }

    res.render('ajouter_voiture', {
      brands: brandResult.data,
      energies: energyResult.data,
      error: null
    });
  } catch (error) {
    next(error);
  }
});
router.post('/ajouter_voiture', async function(req, res, next) {
  try {
    const { Name, marque, energies, Description } = req.body;
    const energyIds = (Array.isArray(energies) ? energies : [energies])
      .filter(Boolean);

    const data = {
      Name,
      marque:marque,
      energies: energyIds,
      Description
    };
    console.log(JSON.stringify({ data }));

    const createResponse = await fetch(strapiUrl+'/Modeles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data })
    });
    if (!createResponse.ok) {
      const errorDetails = await createResponse.text();
      throw new Error(`Impossible de créer la voiture (${createResponse.status}): ${errorDetails}`);
    }

    res.redirect('/modele');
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
  }).then(res.redirect(`/energies`))
      .catch((error) => {
        console.error(error);
      })
});

module.exports = router;
