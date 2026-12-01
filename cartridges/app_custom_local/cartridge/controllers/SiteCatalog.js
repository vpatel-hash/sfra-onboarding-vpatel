// 'use strict';

// var server = require('server');
// var CatalogMgr = require('dw/catalog/CatalogMgr');

// server.get('Show', function (req, res, next) {
//     var siteCatalog = CatalogMgr.getSiteCatalog();

//     res.render('components/content/catalogdata', {
//         catalog: siteCatalog
//     });

//     next();
// });

// module.exports = server.exports();


'use strict';

var server = require('server');
var CatalogMgr = require('dw/catalog/CatalogMgr');

server.get('Show', function (req, res, next) {
    var siteCatalog = CatalogMgr.getSiteCatalog();

    res.render('catalog/siteCatalog', {
        siteCatalog: siteCatalog,
        catalogId: siteCatalog ? siteCatalog.getID() : 'N/A'
    });

    next();
});

module.exports = server.exports();
