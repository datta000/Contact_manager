const { constants } = require("../constants");

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || res.statusCode || 500;
    res.status(statusCode); // Always set status

    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            return res.json({
                title: "Validation Failed",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "development" ? err.stack : undefined,
            });

        case constants.UNAUTHORIZED:
            return res.json({
                title: "Unauthorized",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "development" ? err.stack : undefined,
            });

        case constants.FORBIDDEN:
            return res.json({
                title: "Forbidden",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "development" ? err.stack : undefined,
            });

        case constants.NOT_FOUND:
            return res.json({
                title: "Not Found",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "development" ? err.stack : undefined,
            });

        case constants.SERVER_ERROR:
            return res.json({
                title: "Server Error",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "development" ? err.stack : undefined,
            });

        default:
            return res.json({
                title: "Error",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "development" ? err.stack : undefined,
            });
    }
};

module.exports = errorHandler;
