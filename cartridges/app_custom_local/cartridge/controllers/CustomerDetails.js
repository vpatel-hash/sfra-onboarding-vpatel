'use strict';

var server = require('server');
var userLoggedIn = require('*/cartridge/scripts/middleware/userLoggedIn');
var csrfProtection = require('*/cartridge/scripts/middleware/csrf');
var Transaction = require('dw/system/Transaction');

/**
 * Helper to safely read nickName and firstName from customer profile
 * @param {dw.customer.Profile} profile - Customer profile object
 * @returns {Object} Greeting details
 */
function getGreetingDetails(profile) {
    var nickName = (profile && profile.custom && 'nickName' in profile.custom && profile.custom.nickName)
        ? profile.custom.nickName
        : '';
    var firstName = (profile && profile.firstName) ? profile.firstName : '';

    return {
        nickName: nickName,
        firstName: firstName
    };
}

/**
 * Render endpoint: Generates the CSRF token and exposes it to pdict.csrf
 */
server.get(
    'Show',
    userLoggedIn.validateLoggedIn,
    csrfProtection.generateToken,
    function (req, res, next) {
        var customerDetailsForm = server.forms.getForm('customerdetails');
        customerDetailsForm.clear();

        var profile = req.currentCustomer.raw.profile;
        if (profile) {
            customerDetailsForm.firstname.value = profile.firstName || '';
            customerDetailsForm.lastname.value = profile.lastName || '';
        }

        var greeting = getGreetingDetails(profile);

        res.render('account/customerDetails', {
            customerDetailsForm: customerDetailsForm,
            nickName: greeting.nickName,
            firstName: greeting.firstName
        });

        next();
    }
);

/**
 * Submit endpoint: Validates the incoming CSRF token before executing
 */
server.post(
    'Save',
    userLoggedIn.validateLoggedIn,
    csrfProtection.validateRequest,
    csrfProtection.generateToken,
    function (req, res, next) {
        var customerDetailsForm = server.forms.getForm('customerdetails');
        var profile = req.currentCustomer.raw.profile;
        var successMsg = null;

        if (customerDetailsForm.valid && profile) {
            Transaction.wrap(function () {
                profile.setFirstName(customerDetailsForm.firstname.value);
                profile.setLastName(customerDetailsForm.lastname.value);
            });

            successMsg = 'Profile successfully updated with CSRF protection!';
        }

        var greeting = getGreetingDetails(profile);

        res.render('account/customerDetails', {
            customerDetailsForm: customerDetailsForm,
            successMsg: successMsg,
            nickName: greeting.nickName,
            firstName: greeting.firstName
        });

        next();
    }
);

module.exports = server.exports();
