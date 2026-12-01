'use strict';

var server = require('server');
var CatalogMgr = require('dw/catalog/CatalogMgr');

server.get('Show', function (req, res, next) {
    var cgid = req.querystring.cgid || 'womens';
    var category = CatalogMgr.getCategory(cgid);
    var subCategoryIDs = [];
    var errorMessage = null;

    if (!category) {
        errorMessage = 'No category found with ID: ' + cgid;
    } else if (category.hasOnlineSubCategories()) {
        var subCategories = category.getOnlineSubCategories();
        var iterator = subCategories.iterator();

        while (iterator.hasNext()) {
            var subCategory = iterator.next();
            subCategoryIDs.push({
                id: subCategory.getID(),
                displayName: subCategory.getDisplayName()
            });
        }
    } else {
        errorMessage = 'Category "' + cgid + '" does not have any online subcategories.';
    }

    res.render('catalog/categorySubcategories', {
        cgid: cgid,
        categoryName: category ? category.getDisplayName() : null,
        subCategoryIDs: subCategoryIDs,
        errorMessage: errorMessage
    });

    next();
});

module.exports = server.exports();
