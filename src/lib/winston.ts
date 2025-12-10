/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import winston from "winston";

/**
 * Custom modules
 */
import config from "@/config";


const { combine, timestamp, json, errors, align, printf, colorize } = winston.format;

//Difine the trnasports arrays to hold different logging transports
const transports: winston.transport[] = [];




// if the application is not running in production, add a console transport
if (config.NODE_ENV !== "production") {
    transports.push(new winston.transports.Console({
        format: combine(
            colorize({all: true}), //add colors to log levels
            timestamp({ format: 'YYYY-MM-DD HH:mm:ss A' }), //Addtimestamp to log
            align(), //Align the log messages
            printf(({ timestamp, level, message, ...meta }) => {
                const metaStr = Object.keys(meta).length ? `\n${JSON.stringify(meta)}` : '';


                return `${timestamp} [${level}]: ${message} ${metaStr}`;
            }),
        ),
    }));
}

//Create a logger instance using Winston
const logger = winston.createLogger({
    level: config.LOG_LEVEL || 'info', //Set the default logging level to 'info'
    format: combine(timestamp(), errors({ stack: true }), json()), // Use JSON fomat for log message 
    transports,
    silent: config.NODE_ENV === "test", //Disable logging in test environment

});

export { logger };