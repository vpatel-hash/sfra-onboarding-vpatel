'use strict';

var decorators = require('*/cartridge/models/customer/decorators/index');

function CurrentCustomer(options) {
    decorators.visitInfo(this, options.ipAddress, options.lastVisitedTime);
    decorators.localeInfo(this, options.locale);
}

module.exports = CurrentCustomer;
