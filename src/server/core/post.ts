import { redis, reddit } from '@devvit/web/server';

export const createPost = async () => {
  const post = await reddit.submitCustomPost({
    title: 'guiltyor-not',
  });
  // The post whose comments we track for the daily recap
  // (best argument, final verdict).
  await redis.set('guilty:trackedPost', post.id);
  return post;
};
