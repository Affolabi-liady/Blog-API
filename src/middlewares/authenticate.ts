import { error } from 'console';
/**
 * @copyright 2025 Affolabi-Dev 
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';

/**
 * Custom modules
 */
import { verifyAccessToken } from '@/lib/jwt';
import { logger } from '@/lib/winston';

/**
 * Types
 */
import type { Request, Response, NextFunction } from 'express';
import type { Types } from 'mongoose';

const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const autHeader = req.headers.authorization;
    // If there's no Bearer token, respond with 401 Unauthorized
    if (!autHeader?.startsWith('Bearer ')) {
        res.status(401).json({
            code: 'AuthenticationError',
            message: 'Access denied, No token provided',
        });
        return;
    }
    // Split out the token from 'Bearer ' prefix
    const [_, token] = autHeader.split(' ');

    try {
        // Verify the token and extrat the userId form the payload
        const jwtPayload = verifyAccessToken(token) as { userId: Types.ObjectId };

        // Attach the userId to the request object for later user
        req.userId = jwtPayload.userId;

        //Proceed to the next middleware or route handler
        return next();

    } catch (err) {
        // Handle expired token error
        if (err instanceof TokenExpiredError) {
            res.status(401).json({
                code: 'AuthenticationError',
                message: 'Access token expired, request a new one with referesh token',
            });
            return;
        }

        // Handle invalid token error
        if (err instanceof JsonWebTokenError) {
            res.status(401).json({
                code: 'AuthenticationError',
                message: 'Invalid access token',
            });
            return;
        }

        // Catch-all for other errors 
        res.status(500).json({
            code: 'ServerError',
            message: 'Internal server error',
            error: err,
        });

        logger.error('Error during authentication', err);
    }
};

export default authenticate;