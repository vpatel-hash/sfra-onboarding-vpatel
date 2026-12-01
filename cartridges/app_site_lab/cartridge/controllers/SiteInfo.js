'use strict';

var server = require('server');
var Site = require('dw/system/Site');

server.get('Show', function (req, res, next) {
    var currentSite = Site.getCurrent();

    res.json({
        siteID: currentSite.getID(),
        siteName: currentSite.getName(),
        defaultLocale: currentSite.getDefaultLocale(),
        defaultCurrency: currentSite.getDefaultCurrency(),
        timezone: currentSite.getTimezone(),
        status: currentSite.getStatus() === Site.SITE_STATUS_ONLINE ? 'Online' : 'Offline'
    });

    next();
});

module.exports = server.exports();
