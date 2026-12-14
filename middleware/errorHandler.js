const routeNotFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    });
};

const handleErrors = (err, req, res, next) => {
    console.error(err.stack || err);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "An unexpected server error occurred."
    });
};

module.exports = {
    routeNotFound,
    handleErrors
};