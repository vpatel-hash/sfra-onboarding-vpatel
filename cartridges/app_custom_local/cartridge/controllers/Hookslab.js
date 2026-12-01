'use strict';

var server = require('server');
var HookMgr = require('dw/system/HookMgr');

server.get('Show', function (req, res, next) {
    var viewData = res.getViewData();
    var hookName = 'app.custom.viewdata.extend';

    // Defensive check before invoking the registered hook
    if (HookMgr.hasHook(hookName)) {
        HookMgr.callHook(hookName, 'extendViewData', viewData);
    }

    res.render('hooks/hooksLabResult', viewData);

    next();
});

module.exports = server.exports();
