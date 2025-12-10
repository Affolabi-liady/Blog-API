import { create } from 'domain';
/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import DOMPurity from 'dompurify';
import { JSDOM } from 'jsdom';

/**
 * Custom Modules
 */
import { logger } from '@/lib/winston';

/**
 * Models
 */
import Blog from '@/models/blog';
import Comment from '@/models/comment';

/**
 * Types
 */
import type { Request, Response } from 'express';
import type { IComment } from '@/models/comment';

type CommentData = Pick<IComment, 'content'>;

/**
 * Purify the blog content
 */

const window = new JSDOM('').window;
const purify = DOMPurity(window);


const commentBlog = async (req: Request, res: Response): Promise<void> => {
    const { content } = req.body as CommentData;
    const { blogId } = req.params;
    const userId = req.userId;
    
    try {
        const blog = await Blog.findById(blogId).select('_id commentsCont').exec();

        if (!blog) {
            res.status(404).json({
                code: 'NotFound',
                message: 'Blog not found',
            });
            return;
        }

        const cleanContennt  = purify.sanitize(content);

        const newComment = await Comment.create({
            blogId,
            content: cleanContennt,
            userId,
        });

        logger.info('New comment created', newComment);

        blog.commentsCount = (blog.commentsCount || 0) + 1;
        await blog.save();

        logger.info('Blog comments count update', {
            blogId: blog._id,
            likesCount: blog.commentsCount,
        });

        res.status(201).json({
            comment: newComment,
        })

 
    }   catch (err) {
            res.status(500).json({
                code: 'ServerError',
                message: 'Internal server error',
                error: err,
            });

            logger.error('Error durring commenting in blog', err);
        }
};

export default commentBlog;

