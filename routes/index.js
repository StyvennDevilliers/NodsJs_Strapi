var express = require('express');
var router = express.Router();

async function getCollection(collection) {
  const entries = [];
  let page = 1;
  let pageCount = 1;

  while (page <= pageCount) {
    const query = new URLSearchParams({
      populate: '*',
      'pagination[page]': String(page),
      'pagination[pageSize]': '100'
    });
    const response = await fetch(`http://localhost:1337/api/${collection}?${query}`);

    if (!response.ok) {
      throw new Error(`Impossible de charger ${collection} depuis Strapi (${response.status}).`);
    }

    const result = await response.json();

    if (!Array.isArray(result.data)) {
      throw new Error(`La réponse de Strapi ne contient pas de liste pour ${collection}.`);
    }

    entries.push(...result.data);
    pageCount = result.meta && result.meta.pagination
      ? result.meta.pagination.pageCount
      : page;
    page += 1;
  }

  return entries;
}

router.get('/', async function(req, res, next) {
  try {
    const models = await getCollection('Modeles');
    res.render('index', { title: 'Voitures', models, brands: null, isHome: true });
  } catch (error) {
    next(error);
  }
});
router.get('/modele', async function(req, res, next) {
  try {
    const models = await getCollection('Modeles');
    res.render('index', { title: 'Modèles', models, brands: null, isHome: false });
  } catch (error) {
    next(error);
  }
});

router.get('/marque', async function(req, res, next) {
  try {
    const brands = await getCollection('Marques');
    res.render('index', { title: 'Marques', models: null, brands, isHome: false });
  } catch (error) {
    next(error);
  }
});

router.get('/modeles/:documentId', async function(req, res, next) {
  try {
    const response = await fetch(
      `http://localhost:1337/api/Modeles/${encodeURIComponent(req.params.documentId)}?populate=*`
    );

    if (response.status === 404) {
      return next();
    }

    if (!response.ok) {
      throw new Error(`Impossible de charger le modèle depuis Strapi (${response.status}).`);
    }

    const result = await response.json();

    if (!result.data) {
      return next();
    }

    res.render('modele', {
      model: result.data,
      title: result.data.Name || 'Voiture'
    });
  } catch (error) {
    next(error);
  }
});

router.get('/energies/:documentId', async function(req, res, next) {
  try {
    const response = await fetch(
      `http://localhost:1337/api/Energies/${encodeURIComponent(req.params.documentId)}`
    );

    if (response.status === 404) {
      return next();
    }

    if (!response.ok) {
      throw new Error(`Impossible de charger l'énergie depuis Strapi (${response.status}).`);
    }

    const result = await response.json();

    if (!result.data) {
      return next();
    }

    const modelDocumentId = typeof req.query.model === 'string' ? req.query.model : '';
    const backToModel = req.query.source === 'modele' && /^[\w-]+$/.test(modelDocumentId);

    res.render('energie', {
      energy: result.data,
      title: result.data.Name || 'Énergie',
      backUrl: backToModel ? `/modeles/${encodeURIComponent(modelDocumentId)}` : '/',
      backLabel: backToModel ? 'Retour au modèle' : 'Retour aux voitures'
    });
  } catch (error) {
    next(error);
  }
});

router.get('/marque/:documentId', async function(req, res, next) {
  try {
    const response = await fetch(
      `http://localhost:1337/api/Marques/${encodeURIComponent(req.params.documentId)}`
    );

    if (response.status === 404) {
      return next();
    }

    if (!response.ok) {
      throw new Error(`Impossible de charger la marque depuis Strapi (${response.status}).`);
    }

    const result = await response.json();

    if (!result.data) {
      return next();
    }

    res.render('marque', {
      brand: result.data,
      title: result.data.Name || 'Marque',
      backUrl: req.query.source === 'marque' ? '/marque' : '/',
      backLabel: req.query.source === 'marque' ? 'Retour aux marques' : 'Retour aux modèles'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
