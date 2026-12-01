'use strict';

var server = require('server');
var ProductFactory = require('*/cartridge/scripts/factories/product');

server.get('Show', function (req, res, next) {
    // ProductFactory.get reads req.querystring (e.g. ?pid=...) and builds the SFRA product model
    var product = ProductFactory.get(req.querystring);

    res.render('custom/productDisplay', {
        product: product
    });

    next();
});

module.exports = server.exports();
