'use strict';

var server = require('server');
var Transaction = require('dw/system/Transaction');
var CustomerMgr = require('dw/customer/CustomerMgr');

server.extend(module.superModule);

/**
 * Save custom premium subscription checkbox value after registration succeeds
 */
server.append('SubmitRegistration', function (req, res, next) {
    this.on('route:BeforeComplete', function (request, response) {
        var viewData = response.getViewData();

        if (viewData.success) {
            var registrationForm = server.forms.getForm('profile');
            var isPremium = registrationForm.customer.addtopremiumsubscription.checked;
            var email = registrationForm.customer.email.value;

            var customer = CustomerMgr.getCustomerByLogin(email);
            if (customer && customer.profile) {
                Transaction.wrap(function () {
                    customer.profile.custom.addToPremiumSubscription = isPremium;
                });
            }
        }
    });

    next();
});

/**
 * Populate greeting details, US dynamic group membership, and premium subscription status for My Account
 */
server.append('Show', function (req, res, next) {
    var viewData = res.getViewData();
    var currentCustomer = req.currentCustomer && req.currentCustomer.raw;
    var profile = currentCustomer && currentCustomer.profile;

    // 1. Defensive check for nickName and firstName
    var nickName = (profile && profile.custom && 'nickName' in profile.custom && profile.custom.nickName)
        ? profile.custom.nickName
        : '';
    var firstName = (profile && profile.firstName) ? profile.firstName : '';

    // 2. Check dynamic customer group membership for US locale
    var isUSMember = false;
    if (currentCustomer && currentCustomer.customerGroups) {
        var groupsIter = currentCustomer.customerGroups.iterator();
        while (groupsIter.hasNext()) {
            var group = groupsIter.next();
            if (group.ID === 'US_Locale_Users') {
                isUSMember = true;
                break;
            }
        }
    }

    // 3. Defensive check for addToPremiumSubscription boolean attribute
    var isPremiumSubscriber = Boolean(
        profile &&
        profile.custom &&
        'addToPremiumSubscription' in profile.custom &&
        profile.custom.addToPremiumSubscription === true
    );

    viewData.nickName = nickName;
    viewData.firstName = firstName;
    viewData.isUSMember = isUSMember;
    viewData.isPremiumSubscriber = isPremiumSubscriber;

    res.setViewData(viewData);
    next();
});

module.exports = server.exports();
