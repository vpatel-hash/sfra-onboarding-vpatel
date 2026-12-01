'use strict';

function processForm(req, paymentForm, viewFormData) {
    var viewData = viewFormData;

    viewData.paymentMethod = {
        value: paymentForm.paymentMethod.value,
        htmlName: paymentForm.paymentMethod.htmlName
    };

    return {
        error: false,
        viewData: viewData
    };
}

function savePaymentInformation(req, basket, billingData) {
    // No extra customer wallet data needed for this lab
}

exports.processForm = processForm;
exports.savePaymentInformation = savePaymentInformation;
