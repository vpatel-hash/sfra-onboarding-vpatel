'use strict';

var server = require('server');
var ProductMgr = require('dw/catalog/ProductMgr');
var CustomProductModel = require('*/cartridge/models/customProduct');

server.get('Show', function (req, res, next) {
    var pid = req.querystring.pid;
    var apiProduct = pid ? ProductMgr.getProduct(pid) : null;
    var productModel = null;
    var errorMessage = null;

    if (!pid) {
        errorMessage = 'Please provide a product ID using ?pid=<product-id>';
    } else if (!apiProduct) {
        errorMessage = 'Product not found for ID: ' + pid;
    } else {
        productModel = new CustomProductModel(apiProduct, 'custom-lab-pricebook');
    }

    res.render('catalog/productPriceInventory', {
        product: productModel,
        errorMessage: errorMessage
    });

    next();
});

module.exports = server.exports();
