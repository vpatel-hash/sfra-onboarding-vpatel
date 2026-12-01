'use strict';

var server = require('server');
var ProductMgr = require('dw/catalog/ProductMgr');

server.get('Show', function (req, res, next) {
    var pid = req.querystring.pid;
    var product = pid ? ProductMgr.getProduct(pid) : null;
    var primaryCategoryId = null;
    var productName = null;

    if (product) {
        productName = product.getName();

        // Retrieve primary category
        var primaryCategory = product.getPrimaryCategory();

        // If the product is a variant without a direct primary category, fallback to its master
        if (!primaryCategory && product.isVariant()) {
            primaryCategory = product.getMasterProduct().getPrimaryCategory();
        }

        if (primaryCategory) {
            primaryCategoryId = primaryCategory.getID();
        }
    }

    res.render('catalog/productInfo', {
        pid: pid,
        product: product,
        productName: productName,
        primaryCategoryId: primaryCategoryId
    });

    next();
});

module.exports = server.exports();
