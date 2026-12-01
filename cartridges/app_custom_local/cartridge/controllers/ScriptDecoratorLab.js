'use strict';

var server = require('server');
var CurrentCustomerModel = require('*/cartridge/models/currentCustomer');

/**
 * Controller: ScriptDecoratorLab-Show
 * Usage: /on/demandware.store/Sites-RefArch-Site/en_US/ScriptDecoratorLab-Show
 */
server.get('Show', function (req, res, next) {
    var customerTracking = new CurrentCustomerModel({
        ipAddress: request.httpRemoteAddress,
        locale: request.locale,
        lastVisitedTime: Date.now()
    });

    res.render('lab/scriptDecoratorLab', {
        customerTracking: customerTracking
    });

    return next();
});

module.exports = server.exports();
