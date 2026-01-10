// Application configuration
const config = {
    appName: "AuthSystem",
    version: "1.0.0"
};
module.exports = config;

// Environment settings
config.env = process.env.NODE_ENV || 'development';
