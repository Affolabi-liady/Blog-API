/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */

/**
 * Node modules 
 */
import dotenv from "dotenv";

/**
 * Types
 */
import type ms from 'ms'

dotenv.config();

const config = {
    PORT: process.env.PORT || 3000,
    NODE_ENV: process.env.NODE_ENV,
    WHITELIST_ORIGINS: ['http://docs.blog-api.codewithsadee.com'],
    MONGO_URI: process.env.MONGO_URI,
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET as ms.StringValue,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as ms.StringValue,
    ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY as ms.StringValue,
    REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY as ms.StringValue,
    WHITELIST_ADMINS_MAIL: [
        'hamidlad@gmail.com',
        'affolabi.dev@gmail.com',
    ],
    defaultResLimit: 20,
    defaultResOffset: 0,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME!,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY!,
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET!,
};

export default config;