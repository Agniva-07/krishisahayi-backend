function logInfo(msg) {
    console.log(`[INFO] ${new Date().toISOString()} - ${msg}`);
}

function logError(err) {
    console.error(`[ERROR] ${new Date().toISOString()} -`, err);
}

module.exports = { logInfo, logError };
