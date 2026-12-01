'use strict';

var File = require('dw/io/File');
var FileWriter = require('dw/io/FileWriter');
var XMLStreamWriter = require('dw/io/XMLStreamWriter');
var CustomerMgr = require('dw/customer/CustomerMgr');
var Status = require('dw/system/Status');
var Logger = require('dw/system/Logger');

/**
 * Task-oriented job step: Creates an export directory in IMPEX and writes
 * an XML file containing all registered customer email addresses.
 * @param {Object} parameters - Job step parameters from steptypes.json
 * @returns {dw.system.Status} Execution status
 */
function execute(parameters) {
    var log = Logger.getLogger('impexExportLab', 'CustomJobs');
    var exportFolder = (parameters && parameters.ExportFolder) ? parameters.ExportFolder : 'lab_exports';
    var fileName = (parameters && parameters.FileName) ? parameters.FileName : 'customer_emails.xml';

    var profilesIter = null;
    var fileWriter = null;
    var xsw = null;
    var exportedCount = 0;

    try {
        // 1. Create target directory inside IMPEX/src/
        var dirPath = File.IMPEX + File.SEPARATOR + 'src' + File.SEPARATOR + exportFolder;
        var directory = new File(dirPath);
        if (!directory.exists()) {
            directory.mkdirs();
            log.info('Created IMPEX directory: {0}', dirPath);
        }

        // 2. Create the XML file inside the target directory
        var file = new File(dirPath + File.SEPARATOR + fileName);
        if (!file.exists()) {
            file.createNewFile();
        }

        fileWriter = new FileWriter(file, 'UTF-8');
        xsw = new XMLStreamWriter(fileWriter);

        xsw.writeStartDocument('UTF-8', '1.0');
        xsw.writeStartElement('emails');

        // 3. Query all registered customer profiles and write emails to XML
        profilesIter = CustomerMgr.searchProfiles('', 'customerNo asc');
        while (profilesIter.hasNext()) {
            var profile = profilesIter.next();
            var email = profile.getEmail();

            if (email) {
                xsw.writeStartElement('record');
                xsw.writeAttribute('customerNo', profile.getCustomerNo());
                xsw.writeCharacters(email);
                xsw.writeEndElement(); // </record>
                exportedCount++;
            }
        }

        xsw.writeEndElement(); // </emails>
        xsw.writeEndDocument();

        log.info('Exported {0} customer emails to {1}', exportedCount, file.getFullPath());
    } catch (e) {
        log.error('Error exporting customer emails to IMPEX: {0}', e.message);
        return new Status(Status.ERROR, 'ERROR', e.message);
    } finally {
        if (xsw) {
            xsw.close();
        }
        if (fileWriter) {
            fileWriter.close();
        }
        if (profilesIter) {
            profilesIter.close();
        }
    }

    return new Status(Status.OK, 'FINISHED', 'Exported ' + exportedCount + ' customer emails to IMPEX/src/' + exportFolder + '/' + fileName);
}

module.exports = {
    execute: execute
};
