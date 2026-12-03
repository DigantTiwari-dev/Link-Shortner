const mongoose = require('mongoose');

const requireDatabase = (req, res, next) => {
    if (process.env.NODE_ENV === 'test' || mongoose.connection.readyState === 1) {
        return next();
    }

    return res.status(503).json({
        success: false,
        message: 'Database is unavailable. Configure valid MongoDB credentials and verify the database connection.'
    });
};

module.exports = requireDatabase;
