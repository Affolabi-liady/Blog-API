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
import commentBlog from '@/controllers/v1/comment/comment_blog';
import getCommentsByBlog from '@/controllers/v1/comment/get_comment_by_blog';
import deleteComment from '@/controllers/v1/comment/delete_comment';

const router = Router(); 

router.post(
    '/blog/:blogId',
    authenticate,
    authorize(['admin', 'user']),
    param('blogId').isMongoId().withMessage('Invalid blog id'),
    body('content').trim().notEmpty().withMessage('Content is requered'),
    validationError,
    commentBlog,
)

router.get(
    '/blog/:blogId',
    authenticate,
    authorize(['admin', 'user']),
    param('blogId').isMongoId().withMessage('Invalid blog id'),
    validationError,
    getCommentsByBlog,
)

router.delete(
    '/:commentId',
    authenticate,
    authorize(['admin', 'user']),
    param('commentId').isMongoId().withMessage('Invalid comment id'),
    deleteComment
)
export default router;