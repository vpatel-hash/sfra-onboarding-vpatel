'use strict';

var server = require('server');
var PromotionMgr = require('dw/campaign/PromotionMgr');

/**
 * Controller: PromotionsLab-Show
 * Retrieves all active promotions applicable to the current session/customer
 * via PromotionMgr and renders them on a custom storefront page.
 */
server.get('Show', function (req, res, next) {
    var activePromotions = PromotionMgr.getActivePromotions().getPromotions();
    var promotionsIterator = activePromotions.iterator();
    var promotionsList = [];

    while (promotionsIterator.hasNext()) {
        var promo = promotionsIterator.next();

        promotionsList.push({
            id: promo.getID(),
            name: promo.getName() || promo.getID(),
            promotionClass: promo.getPromotionClass(),
            calloutMsg: promo.getCalloutMsg() ? promo.getCalloutMsg().getMarkup() : '',
            details: promo.getDetails() ? promo.getDetails().getMarkup() : '',
            exclusivity: promo.getExclusivity(),
            campaignID: promo.getCampaign() ? promo.getCampaign().getID() : 'N/A'
        });
    }

    res.render('promotionsLab/show', {
        totalCount: promotionsList.length,
        promotions: promotionsList
    });

    return next();
});

module.exports = server.exports();
