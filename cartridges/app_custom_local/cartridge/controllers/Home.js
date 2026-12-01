
'use strict';

var server = require('server');
var Resource = require('dw/web/Resource');
var Site = require('dw/system/Site');
// var ProductMgr = require('dw/catalog/ProductMgr');
// var Transaction = require('dw/system/Transaction');

server.extend(module.superModule);

server.append('Show', function (req, res, next) {
    // TEMPORARY QUOTA LAB TEST: Attempt to modify a read-only Product object on a storefront request
    // var product = ProductMgr.getProduct('25518447M');
    // if (product) {
    //     Transaction.wrap(function () {
    //         product.setOnlineFlag(true);
    //     });
    // }

    req.pageMetaData.setTitle('My Custom Storefront Home');
    req.pageMetaData.setDescription('Welcome to our customized SFRA storefront homepage!');

    var controllerLocalizedMsg = Resource.msg('home.msg.controller', 'customHome', null);
    var currentSite = Site.getCurrent();

    res.render('home/customHomePage', {
        controllerMsg: controllerLocalizedMsg,
        amProgressing: currentSite.getCustomPreferenceValue('amProgressing'),
        currentLabName: currentSite.getCustomPreferenceValue('currentLabName')
    });

    next();
});

module.exports = server.exports();
