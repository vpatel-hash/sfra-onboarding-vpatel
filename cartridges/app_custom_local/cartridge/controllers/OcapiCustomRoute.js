'use strict';

var server = require('server');
var Transaction = require('dw/system/Transaction');
var userLoggedIn = require('*/cartridge/scripts/middleware/userLoggedIn');

server.post('UpdateName', userLoggedIn.validateLoggedIn, function (req, res, next) {
    var currentCustomer = req.currentCustomer && req.currentCustomer.raw;
    var profile = currentCustomer && currentCustomer.profile;

    if (!profile) {
        res.setStatusCode(401);
        res.json({
            error: true,
            message: 'Authenticated customer profile not found in session.'
        });
        return next();
    }

    // Parse incoming JSON body or form parameters
    var requestBody = {};
    if (req.body) {
        try {
            requestBody = JSON.parse(req.body);
        } catch (e) {
            res.setStatusCode(400);
            res.json({
                error: true,
                message: 'Invalid JSON payload.'
            });
            return next();
        }
    }

    var newFirstName = requestBody.firstName || (req.form && req.form.firstName);
    var newLastName = requestBody.lastName || (req.form && req.form.lastName);

    if (!newFirstName && !newLastName) {
        res.setStatusCode(400);
        res.json({
            error: true,
            message: 'Provide firstName and/or lastName in the request body.'
        });
        return next();
    }

    Transaction.wrap(function () {
        if (newFirstName) {
            profile.setFirstName(newFirstName);
        }
        if (newLastName) {
            profile.setLastName(newLastName);
        }
    });

    res.json({
        success: true,
        profile: {
            customerNo: profile.getCustomerNo(),
            login: profile.getCredentials().getLogin(),
            email: profile.getEmail(),
            firstName: profile.getFirstName(),
            lastName: profile.getLastName()
        }
    });

    return next();
});

module.exports = server.exports();
