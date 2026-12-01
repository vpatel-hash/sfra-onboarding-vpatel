'use strict';

var server = require('server');

server.get('Show', function (req, res, next) {
    var CustomItem = require('*/cartridge/models/customItem');

    // Source object matching the lab specifications
    var sourceData = {
        id: 'testId',
        val: 1,
        qty: 1
    };

    var itemModel = new CustomItem(sourceData);

    // Render template with the model instance
    res.render('lab/modelLabTest', {
        item: itemModel,
        isValid: itemModel.isValid()
    });

    next();
});

module.exports = server.exports();
