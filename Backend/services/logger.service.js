// services/logger.service.js
const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, '../logs/logs.txt');

const logger = (message, data = null, error = null) => {
    let log = `
[${new Date().toISOString()}] ${message}
`;

    if (data) {
        log += `Data: ${JSON.stringify(data, null, 2)}\n`;
    }

    if (error) {
        log += `Error: ${error.message || error}\n`;
        if (error.stack) {
            log += `Stack: ${error.stack}\n`;
        }
    }

    log += `----------------------------------\n`;

    fs.appendFile(logPath, log, () => {});
};

module.exports = logger;