'use strict';

var server = require('server');
var ProductSearchModel = require('dw/catalog/ProductSearchModel');

/**
 * Controller: SearchIndexLab-Show
 * Queries the search index directly with ProductSearchModel using the custom 'labSeason' refinement.
 * Example URL: /s/RefArch/SearchIndexLab-Show?season=Summer
 */
server.get('Show', function (req, res, next) {
    var seasonFilter = req.querystring.season || 'Summer';
    var categoryId = req.querystring.cgid || 'root';

    var psm = new ProductSearchModel();
    psm.setCategoryID(categoryId);
    psm.setRecursiveCategorySearch(true);
    psm.addRefinementValues('labSeason', seasonFilter);
    psm.search();

    var hitsIterator = psm.getProductSearchHits();
    var matchedProducts = [];

    while (hitsIterator.hasNext()) {
        var hit = hitsIterator.next();
        var apiProduct = hit.getProduct();

        if (apiProduct) {
            matchedProducts.push({
                id: apiProduct.getID(),
                name: apiProduct.getName(),
                brand: apiProduct.getBrand() || 'N/A',
                labSeason: apiProduct.custom.labSeason || ''
            });
        }
    }

    res.render('searchIndexLab/results', {
        seasonFilter: seasonFilter,
        totalCount: matchedProducts.length,
        products: matchedProducts
    });

    return next();
});

module.exports = server.exports();
