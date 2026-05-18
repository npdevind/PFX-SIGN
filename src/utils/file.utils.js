const fs = require('fs');

/**
 * Ensures that a directory exists. If it doesn't, it creates it synchronously.
 * @param {string} dirPath - The absolute path of the directory.
 */
exports.ensureDirectoryExists = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
};
