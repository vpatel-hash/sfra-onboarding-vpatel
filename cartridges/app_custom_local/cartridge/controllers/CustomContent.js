'use strict';

var server = require('server');
var ContentMgr = require('dw/content/ContentMgr');
var ContentModel = require('*/cartridge/models/content');

server.get('Show', function (req, res, next) {
    var cid = req.querystring.cid;
    var apiContent = cid ? ContentMgr.getContent(cid) : null;
    var content = null;
    var errorMessage = null;

    if (!cid) {
        errorMessage = 'Please provide a Content Asset ID using ?cid=<asset-id>';
    } else if (!apiContent || !apiContent.online) {
        errorMessage = 'Content Asset "' + cid + '" was not found or is offline.';
    } else {
        content = new ContentModel(apiContent, 'content/customContentPage');
    }

    res.render('content/customContentPage', {
        cid: cid,
        content: content,
        errorMessage: errorMessage
    });

    next();
});

module.exports = server.exports();
