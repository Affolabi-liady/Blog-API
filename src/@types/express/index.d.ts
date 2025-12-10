/**
 * @Copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */
import * as express from 'express';

/**
 * Types 
 */
import { Types } from 'mongoose';

declare global {
    namespace Express {
        interface Request {
            userId: Types.ObjectId;
        }
    }
}