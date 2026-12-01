'use strict';

var Logger = require('dw/system/Logger');

/**
 * Executes a sample process and logs execution milestones at Info, Warn, and Error levels
 * @param {string} actionName - Name of the triggered action
 * @returns {Object} Execution status summary
 */
function executeAndLog(actionName) {
    var customLogger = Logger.getLogger('labExecution', 'LabLogging');
    var targetAction = actionName || 'defaultTask';

    customLogger.info('Execution started for action: {0}', targetAction);

    if (targetAction === 'simulateWarning') {
        customLogger.warn('Execution warning in {0}: optional parameter missing, continuing with defaults.', targetAction);
        return {
            success: true,
            level: 'WARN',
            message: 'Logged INFO and WARN messages for ' + targetAction
        };
    }

    if (targetAction === 'simulateError') {
        customLogger.error('Execution failed in {0}: simulated runtime error encountered.', targetAction);
        return {
            success: false,
            level: 'ERROR',
            message: 'Logged INFO and ERROR messages for ' + targetAction
        };
    }

    customLogger.info('Execution completed successfully for action: {0}', targetAction);

    return {
        success: true,
        level: 'INFO',
        message: 'Logged execution start and completion for ' + targetAction
    };
}

module.exports = {
    executeAndLog: executeAndLog
};
