/* eslint-disable no-param-reassign */

'use strict';

var Status = require('dw/system/Status');

/**
 * OCAPI Hook: dw.ocapi.shop.product_search.modifyGETResponse
 * @param {Object} doc - ProductSearchResult document
 * @returns {dw.system.Status} Execution status
 */
function modifyGETResponse(doc) {
    if (doc) {
        doc.c_hookIsTriggered = true;
    }

    return new Status(Status.OK);
}

exports.modifyGETResponse = modifyGETResponse;
