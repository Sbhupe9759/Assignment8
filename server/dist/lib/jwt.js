"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signJwt = signJwt;
exports.verifyJwt = verifyJwt;
const jsonwebtoken_1 = require("jsonwebtoken");
function signJwt(payload, expiresIn = '7d') {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not set');
    }
    return (0, jsonwebtoken_1.sign)(payload, secret, { expiresIn });
}
function verifyJwt(token) {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not set');
    }
    try {
        return (0, jsonwebtoken_1.verify)(token, secret);
    }
    catch {
        return null;
    }
}
