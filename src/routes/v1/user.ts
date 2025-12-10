/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { Router } from "express";
import { body, param, query } from "express-validator";

/**
 * Middlewares
 */

import authenticate from '@/middlewares/authenticate';
import validationError from '@/middlewares/validationError';
import authorize from "@/middlewares/authorize";


/**
 * Controllers
 */
import getCurrentUser from '@/controllers/v1/user/get_current_user';
import updateCurrentUser from '@/controllers/v1/user/update_current_user';
import deleteCurrentUser from '@/controllers/v1/user/delete_current_user';
import getAllUsers from '@/controllers/v1/user/get_all_user';
import getUser from '@/controllers/v1/user/get_user';
import deleteUser from '@/controllers/v1/user/delete_user';


/**
 * Models
 */
import User from '@/models/user';
import { getActiveResourcesInfo } from "process";


const router = Router();

router.get(
    '/current',
    authenticate,
    authorize(['admin', 'user']),
    getCurrentUser,
);

router.put(
   '/current',
   authenticate, 
   authorize(['admin', 'user']),
   body('username')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('username must be less 20 characters')
    .custom(async (value) => {
        const userExists = await User.exists({ username: value });

        if (userExists) {
            throw new Error('This username is already use');
        }
    }),
   body('email')
        .optional()
        .isLength({ max: 50 })
        .withMessage('Email must be less 50 characters')
        .isEmail()
        .withMessage('Invalid email address')
        .custom(async (value) => {
        }),
   body('password')
        .optional()
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters'),
   body('frist_name')
        .optional()
        .isLength({ max: 20 })
        .withMessage('First name must be less 20 characters'),
   body('last_name')
        .optional()
        .isLength({ max: 20 })
        .withMessage('Last name must be less 20 characters'),
    body(['website', 'facebook', 'instagram', 'linkedin', 'x', 'youtube'])
        .optional()
        .isURL()
        .withMessage('Invalid URL')
        .isLength({ max: 100 })
        .withMessage('URL must be less 100 characters'),
   validationError,
   updateCurrentUser,
);

router.delete(
    '/current',
    authenticate,
    authorize(['admin', 'user']),
    deleteCurrentUser,
);

router.get(
    '/',
    authenticate,
    authorize(['admin']),
    query('limit')
        .optional()
        .isInt({ min: 1, max: 50 })
        .withMessage('Limit must be between 1 to 50'),
    query('offset')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Offset must be a positive integer'),
    validationError,
    getAllUsers,
);

router.get(
    '/:userId',
    authenticate,
    authorize(['admin']),
    param('userId')
        .notEmpty()
        .isMongoId()
        .withMessage('Invalid user ID'),
    validationError,
    getUser,
)



router.delete(
    '/:userId',
    authenticate,
    authorize(['admin']),
    param('userId')
        .notEmpty()
        .isMongoId()
        .withMessage('Invalid user ID'),
    validationError,
    deleteUser
)

export default router;
