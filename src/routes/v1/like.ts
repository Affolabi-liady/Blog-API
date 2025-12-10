/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { Router } from "express";
import { body, param } from "express-validator";

/**
 * Middlewares
 */
import authenticate from '@/middlewares/authenticate';
import authorize from "@/middlewares/authorize";
import validationError from '@/middlewares/validationError';

/**
 * Controllers
 */
import likeBlog from '@/controllers/v1/like/like_blog';
import unlikeBlog from '@/controllers/v1/like/unlike';

const router = Router(); 

router.post(
    '/:blog/:blogId',
    authenticate,
    authorize(['admin', 'user']),
    param('blogId').isMongoId().withMessage('Invalid blog id'),
    body('userId')
        .notEmpty()
        .withMessage('Invalid user id')
        .isMongoId()
        .withMessage('Invalid user id'),
    validationError,
    likeBlog,
)
 

router.delete(
    '/:blog/:blogId',
    authenticate,
    authorize(['admin', 'user']),
    param('blogId').isMongoId().withMessage('Invalid blog id'),
    body('userId')
        .notEmpty()
        .withMessage('Invalid user id')
        .isMongoId()
        .withMessage('Invalid user id'),
    validationError,
    unlikeBlog,
)
export default router;