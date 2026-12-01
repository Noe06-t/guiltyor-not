import { Hono } from 'hono';
import type { UiResponse } from '@devvit/web/shared';
import { context, redis } from '@devvit/web/server';
import { createPost } from '../core/post';
import { getDayIndex } from '../../shared/cases';
import { publishDailyResults } from './scheduler';

export const menu = new Hono();

menu.post('/post-create', async (c) => {
  try {
    const post = await createPost();

    return c.json<UiResponse>(
      {
        navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
      },
      200
    );
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    return c.json<UiResponse>(
      {
        showToast: 'Failed to create post',
      },
      400
    );
  }
});

menu.post('/publish-daily-results', async (c) => {
  try {
    const message = await publishDailyResults();
    return c.json<UiResponse>({ showToast: message }, 200);
  } catch (error) {
    console.error(`Error publishing daily results: ${error}`);
    return c.json<UiResponse>(
      {
        showToast: "Failed to publish today's recap",
      },
      400
    );
  }
});

menu.post('/next-day', async (c) => {
  try {
    const offset = await redis.incrBy('guilty:dayOffset', 1);
    const dayIndex = getDayIndex() + offset;

    return c.json<UiResponse>(
      {
        showToast: `Next day: case #${dayIndex + 1}`,
      },
      200
    );
  } catch (error) {
    console.error(`Error advancing day: ${error}`);
    return c.json<UiResponse>(
      {
        showToast: 'Failed to advance to the next day',
      },
      400
    );
  }
});
