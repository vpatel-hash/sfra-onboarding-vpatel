'use strict';

var server = require('server');
var ContentMgr = require('dw/content/ContentMgr');
var ContentModel = require('*/cartridge/models/content');

/**
 * Controller: ContentAssetLab-Show
 * Receives ?cid=<assetID> (or ?aid=<assetID>), retrieves the Content Asset via ContentMgr,
 * wraps it in SFRA's ContentModel, and renders the page.
 */
server.get('Show', function (req, res, next) {
    var assetID = req.querystring.cid || req.querystring.aid;

    if (!assetID) {
        res.setStatusCode(400);
        res.render('contentAssetLab/show', {
            errorMessage: 'Please provide a Content Asset ID using ?cid=<assetID>.'
        });
        return next();
    }

    var apiContent = ContentMgr.getContent(assetID);

    if (apiContent && apiContent.online) {
        var content = new ContentModel(apiContent, 'contentAssetLab/show');
        res.render('contentAssetLab/show', {
            content: content
        });
    } else {
        res.setStatusCode(404);
        res.render('contentAssetLab/show', {
            errorMessage: 'Content Asset "' + assetID + '" was not found or is offline.'
        });
    }

    return next();
});

module.exports = server.exports();
