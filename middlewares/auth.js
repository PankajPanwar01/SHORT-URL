const { getUser } = require("../service/auth");

function checkForAuthentication(req, res, next) {
    const token = req.cookies?.token;

    req.user = null;

    if (!token) {
        return next();
    }

    try {
        const user = getUser(token);

        req.user = user || null;
    } catch (err) {
        // invalid token case
        req.user = null;
    }

    return next();
}

function restrictTo(roles = []) {
    return function (req, res, next) {
        if (!req.user) {
            return res.redirect("/login");
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).send("Unauthorized");
        }

        return next();
    };
}

module.exports = {
    checkForAuthentication,
    restrictTo,
};