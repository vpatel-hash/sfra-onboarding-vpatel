'use strict';

var Status = require('dw/system/Status');
var Mail = require('dw/net/Mail');
var Logger = require('dw/system/Logger');

/**
 * OCAPI Hook: dw.ocapi.shop.customer.afterPOST
 * Sends a one-time welcome email when a registered customer logs in via /customers/auth
 * and marks profile.custom.ocapiLoginEmailSent = true.
 * @param {dw.customer.Customer} customer - Authenticated customer object
 * @returns {dw.system.Status} Execution status
 */
function afterPOST(customer) {
    var log = Logger.getLogger('ocapiHooksLab', 'OCAPIHooks');

    // Only process registered credential logins (skip guest auth requests)
    if (!customer || !customer.authenticated || !customer.profile) {
        return new Status(Status.OK);
    }

    var profile = customer.profile;
    var alreadySent = Boolean(
        profile.custom &&
        'ocapiLoginEmailSent' in profile.custom &&
        profile.custom.ocapiLoginEmailSent === true
    );

    if (!alreadySent) {
        var email = profile.getEmail();
        var firstName = profile.getFirstName() || 'Customer';

        if (email) {
            var mail = new Mail();
            mail.addTo(email);
            mail.setFrom('no-reply@example.com');
            mail.setSubject('Welcome to Our Storefront via OCAPI!');
            mail.setContent(
                'Hello ' + firstName + ',\n\n' +
                'Thank you for logging into your account. This one-time greeting was triggered by an OCAPI hook.\n\n' +
                'Best regards,\nStorefront Team'
            );

            var sendResult = mail.send();
            if (!sendResult.isError()) {
                // OCAPI hooks are already transactional—do NOT wrap in Transaction.wrap()
                profile.custom.ocapiLoginEmailSent = true;
                log.info('Sent first-login OCAPI email to {0} and updated ocapiLoginEmailSent=true.', email);
            } else {
                log.warn('Failed to send OCAPI login email to {0}: {1}', email, sendResult.getMessage());
            }
        }
    } else {
        log.info('Skipping OCAPI login email for {0}: ocapiLoginEmailSent is already true.', profile.getEmail());
    }

    return new Status(Status.OK);
}

module.exports = {
    afterPOST: afterPOST
};
