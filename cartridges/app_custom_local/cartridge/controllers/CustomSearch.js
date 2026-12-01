'use strict';

var server = require('server');
var ProductSearchModel = require('dw/catalog/ProductSearchModel');

server.get('Show', function (req, res, next) {
    var seasonValue = req.querystring.season || 'Summer';
    var categoryId = req.querystring.cgid || 'root';

    var psm = new ProductSearchModel();
    psm.setCategoryID(categoryId);
    psm.addRefinementValues('labSeason', seasonValue);
    psm.search();

    var searchHitsIter = psm.getProductSearchHits();
    var products = [];

    while (searchHitsIter.hasNext()) {
        var hit = searchHitsIter.next();
        var product = hit.getProduct();

        if (product) {
            products.push({
                id: product.getID(),
                name: product.getName(),
                price: product.getPriceModel().getPrice().toFormattedString(),
                season: ('labSeason' in product.custom && product.custom.labSeason) ? product.custom.labSeason : 'N/A'
            });
        }
    }

    res.render('catalog/customSearchResults', {
        seasonValue: seasonValue,
        categoryId: categoryId,
        totalCount: psm.getCount(),
        products: products
    });

    next();
});

module.exports = server.exports();
