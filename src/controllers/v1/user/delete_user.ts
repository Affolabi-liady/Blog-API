/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */
 
 /**
  * Node modules
  */
 import { v2 as cloudinary } from 'cloudinary';

/**
 * Custom Modules
 */
import { logger } from '@/lib/winston';
import user from '@/models/user';

/**
 * Models
 */
import User from '@/models/user';
import Blog from '@/models/blog';

/**
 * Types
 */
import type { Request, Response } from 'express';

const deleteUser = async (req: Request, res: Response): Promise<void> => {
    
    const userId = req.params.userId;
    try {
            const blogs = await Blog.find({ author: userId }).select('banner.publicId').lean().exec();
            const publicIds = blogs.map(({ banner }) => banner.publicId);
    
            await cloudinary.api.delete_resources(publicIds);
    
            logger.info('Blog banners deleted from Cloudinary', {
                publicIds,
            });
    
            await Blog.deleteMany({ author: userId });
            logger.info('Multiple blogs deleted successfully', {
                userId,
                blogs,
            });


        
        await User.deleteOne({ _id: userId });
        logger.info('The user account has been deleted successfully', {
            userId,
        });
        res.sendStatus(204);
    }   catch (err) {
            res.status(500).json({
                code: 'ServerError',
                message: 'Internal server error',
                error: err,
            });

            logger.error('Error while deleting curent account', err);
        }
};

export default deleteUser;