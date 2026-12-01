'use strict';

var server = require('server');
var File = require('dw/io/File');
var FileWriter = require('dw/io/FileWriter');

/**
 * Main Task: ImpexLab-CreateFile
 * Creates a new directory under IMPEX/src/labFolder and writes a new text file inside it.
 */
server.get('CreateFile', function (req, res, next) {
    var dirPath = File.IMPEX + File.SEPARATOR + 'src' + File.SEPARATOR + 'labFolder';
    var directory = new File(dirPath);

    if (!directory.exists()) {
        directory.mkdirs();
    }

    var file = new File(dirPath + File.SEPARATOR + 'labTest.txt');
    if (!file.exists()) {
        file.createNewFile();
    }

    var writer = new FileWriter(file, 'UTF-8');
    writer.writeLine('IMPEX Lab file created successfully on ' + new Date().toISOString());
    writer.close();

    res.json({
        success: true,
        directoryPath: directory.fullPath,
        filePath: file.fullPath,
        fileExists: file.exists(),
        fileSize: file.length()
    });

    return next();
});

module.exports = server.exports();
