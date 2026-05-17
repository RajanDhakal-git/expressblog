import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError";

export const verifyUser: RequestHandler = (req, res, next) => {
    try {
        const token = req.cookies?.jwtoken;

        if (!token) {
            throw new ApiError(401, "Token Missing");
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT as string
        );

        req.user = decoded;

        next();

    } catch (err) {
        next(new ApiError(401, "Invalid or expired token", err));
    }
};