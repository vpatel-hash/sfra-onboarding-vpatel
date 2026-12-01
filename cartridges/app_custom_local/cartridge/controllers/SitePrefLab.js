'use strict';

var server = require('server');
var Site = require('dw/system/Site');

server.extend(module.superModule);

server.append('Show', function (req, res, next) {
    var currentSite = Site.getCurrent();
    var isProgressing = currentSite.getCustomPreferenceValue('amProgressing');
    var labName = currentSite.getCustomPreferenceValue('currentLabName');

    var viewData = res.getViewData();
    viewData.amProgressing = isProgressing;
    viewData.currentLabName = labName;

    res.setViewData(viewData);
    return next();
});

module.exports = server.exports();
