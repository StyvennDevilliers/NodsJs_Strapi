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

    await fetch(strapiUrl+'/Modeles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data })
    });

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

router.get('/modifier_marque/:documentId', async function(req, res, next) {
  try {
    const response = await fetch(`${strapiUrl}/Marques/${req.params.documentId}?populate=*`);
    const result = await response.json();
    const item = result.data && (result.data.attributes || result.data);
    if (!item) throw new Error('Marque introuvable.');
    res.render('ajouter_marque', { error: null, item, editing: true });
  } catch (error) {
    next(error);
  }
});

router.post('/modifier_marque/:documentId', async function(req, res, next) {
  try {
    await fetch(`${strapiUrl}/Marques/${req.params.documentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { Name: req.body.Name, Description: req.body.Description } })
    });
    res.redirect('/marque');
  } catch (error) {
    next(error);
  }
});

router.post('/supprimer_marque/:documentId', async function(req, res, next) {
  try {
    await fetch(`${strapiUrl}/Marques/${req.params.documentId}`, { method: 'DELETE' });
    res.redirect('/marque');
  } catch (error) {
    next(error);
  }
});

router.get('/modifier_energie/:documentId', async function(req, res, next) {
  try {
    const response = await fetch(`${strapiUrl}/Energies/${req.params.documentId}?populate=*`);
    const result = await response.json();
    const item = result.data && (result.data.attributes || result.data);
    if (!item) throw new Error('Énergie introuvable.');
    res.render('ajouter_energie', { error: null, item, editing: true });
  } catch (error) {
    next(error);
  }
});

router.post('/modifier_energie/:documentId', async function(req, res, next) {
  try {
    await fetch(`${strapiUrl}/Energies/${req.params.documentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { Name: req.body.Name, Description: req.body.Description } })
    });
    res.redirect('/energies');
  } catch (error) {
    next(error);
  }
});

router.post('/supprimer_energie/:documentId', async function(req, res, next) {
  try {
    await fetch(`${strapiUrl}/Energies/${req.params.documentId}`, { method: 'DELETE' });
    res.redirect('/energies');
  } catch (error) {
    next(error);
  }
});

router.get('/modifier_voiture/:documentId', async function(req, res, next) {
  try {
    const [modelResponse, energyResponse, brandResponse] = await Promise.all([
      fetch(`${strapiUrl}/Modeles/${req.params.documentId}?populate=*`),
      fetch(`${strapiUrl}/Energies?populate=*`),
      fetch(`${strapiUrl}/Marques?populate=*`)
    ]);
    const [modelResult, energyResult, brandResult] = await Promise.all([
      modelResponse.json(),
      energyResponse.json(),
      brandResponse.json()
    ]);
    const item = modelResult.data && (modelResult.data.attributes || modelResult.data);
    if (!item) throw new Error('Voiture introuvable.');
    res.render('ajouter_voiture', {
      brands: brandResult.data || [],
      energies: energyResult.data || [],
      item,
      editing: true,
      documentId: req.params.documentId,
      error: null
    });
  } catch (error) {
    next(error);
  }
});

router.post('/modifier_voiture/:documentId', async function(req, res, next) {
  try {
    const { Name, marque, energies, Description } = req.body;
    const energyIds = (Array.isArray(energies) ? energies : [energies]).filter(Boolean);
    await fetch(`${strapiUrl}/Modeles/${req.params.documentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { Name, marque: marque || null, energies: energyIds, Description } })
    });
    res.redirect('/modele');
  } catch (error) {
    next(error);
  }
});

router.post('/supprimer_voiture/:documentId', async function(req, res, next) {
  try {
    await fetch(`${strapiUrl}/Modeles/${req.params.documentId}`, { method: 'DELETE' });
    res.redirect('/modele');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
