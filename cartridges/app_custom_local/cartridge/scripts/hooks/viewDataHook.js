/* eslint-disable no-param-reassign */

'use strict';

var Status = require('dw/system/Status');

/**
 * Extends viewData passed from a controller with an `updated` flag
 * @param {Object} viewData - Controller viewData object
 * @returns {dw.system.Status} Execution status
 */
function extendViewData(viewData) {
    if (viewData && typeof viewData === 'object') {
        viewData.updated = true;
        return new Status(Status.OK);
    }

    return new Status(Status.ERROR, 'INVALID_VIEW_DATA', 'viewData object was not provided.');
}

module.exports = {
    extendViewData: extendViewData
};
