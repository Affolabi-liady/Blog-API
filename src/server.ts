/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */

/**
 * Node modules 
 */
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";
import helmet from "helmet";

/**
 * Custom modules
 */
import config from "@/config";
import limiter from "@/lib/express_rate_lipmit";
import { connectTodDatabase, disconnectFromDatabase } from "@/lib/mongosse";
import { logger } from "@/lib/winston";



/** 
 * 
 *Router
 */
import v1Routes from "@/routes/v1";

/**
 * Types
 */
import type { CorsOptions } from "cors";

/** 
 * Express app initial (11)
*/
const app = express();

// Configure Cors options
const corsOptions: CorsOptions = {
    origin(origin, callback) {
        if (config.NODE_ENV === "development" || !origin || config.
            WHITELIST_ORIGINS.includes(origin)) {
                callback(null, true);
            } else {
                //Reject requests from non-whitelisted origins
                callback(
                    new Error(`CORS error: ${origin} is not allowed by CORS`), 
                    false,
                ); 
                logger.warn(`CORS error: ${origin} is not allowed by CORS`);
            }
        }
};

// Apply cors middleware
app.use(cors(corsOptions));

//Enable JSON request body parsing
app.use(express.json());

//Enable URL-encoded request body parsing with extended mode
//`extended: true` allows rich objects and arrays via querystring library
app.use(express.urlencoded({ extended: true }));

// Enable cookie parser
app.use(cookieParser());


//Enable response compression to reduce payload size and improuve performance
app.use(compression({
    threshold: 1024, ///Only compress responses larger than 1kB
}));

//Use helmet to enhance security by setting various HTTP headers
app.use(helmet());

// Apply rate limiting middleware to prevent execessive requests and enhance security
app.use(limiter);

/**
 * Immediately Invoked Async Function Expression (IIFE) to start the server
 * 
 * - Tries to connect to the database before initializing the server.
 * - Definies the API route (`/api/v1`).
 * - Starts the server on the specified port and logs the running URL.
 * - If an error occurs during startup, it is logged, and the process exists with statuts 1.
 */

(async () => {
    try {
        await connectTodDatabase();

        app.use("/api/v1", v1Routes);

        app.listen(config.PORT, () => {
            logger.info(`Server is running: http://localhost:${config.PORT}`);
            
        });
    }   
    
    catch (err) {
        logger.error('Failed to start server', err);

        if (config.NODE_ENV === "production") {
            process.exit(1);
        }
    }
})();

const handleServerShutdown = async () => {
    try {
        await disconnectFromDatabase();
        logger.warn('Server SHUTDOWN');
        process.exit(0);
    } catch (err) {
        logger.error('Error durring server shutdown', err);
    }
};

process.on('SIGTERM', handleServerShutdown);
process.on('SIGINT', handleServerShutdown);




