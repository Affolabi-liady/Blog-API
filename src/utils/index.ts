/**
 * @copyright 2025 Affolabi-Dev
 * @license Apache-2.0
 */

/**
 * Genetates a random username
 */
export const genUsername = (): string => {
    const usernamePrefix = 'user-';
    const randomChars = Math.random().toString(36).slice(2);

    const username = usernamePrefix + randomChars;

    return username;
};

/**
 * Genetates a random slug from a title 
 * @param title The title to generate the slug from
 * @returns A random slug
 */

export const genSlug = (title: string): string => {
    const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]\s-/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

    const randomChars = Math.random().toString(36).slice(2);
    const uniqueSlug = `${slug}-${randomChars}`;

    return uniqueSlug;
};
