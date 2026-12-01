'use strict';

var server = require('server');
var ProductMgr = require('dw/catalog/ProductMgr');

server.get('Show', function (req, res, next) {
    var pid = req.querystring.pid;
    var product = pid ? ProductMgr.getProduct(pid) : null;
    var variationNames = [];
    var errorMessage = null;

    if (!pid) {
        errorMessage = 'Please provide a product ID using ?pid=<product-id>';
    } else if (!product) {
        errorMessage = 'No product found with ID: ' + pid;
    } else if (product.isMaster() || product.isVariant()) {
        var variationModel = product.getVariationModel();
        var variants = variationModel.getVariants();
        var iterator = variants.iterator();

        while (iterator.hasNext()) {
            var variant = iterator.next();
            variationNames.push({
                id: variant.getID(),
                name: variant.getName()
            });
        }
    } else {
        errorMessage = 'Product ' + pid + ' is not a variation master or variant.';
    }

    res.render('catalog/productVariations', {
        pid: pid,
        productName: product ? product.getName() : null,
        variationNames: variationNames,
        errorMessage: errorMessage
    });

    next();
});

module.exports = server.exports();
