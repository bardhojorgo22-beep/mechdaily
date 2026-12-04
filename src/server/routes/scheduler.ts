import { Hono } from 'hono';
import { catchUp } from '../core/state';

export const scheduler = new Hono();

scheduler.post('/daily-rollover', async (c) => {
  try {
    const caught = await catchUp();
    // catchUp rolls every day that's behind the real UTC date (normally exactly one)
    const msg = caught.length ? caught.join(' | ') : 'already up to date';
    console.log(msg);
    return c.json({ status: 'ok' });
  } catch (error) {
    console.error('scheduled rollover failed', error);
    return c.json({ status: 'error' }, 500);
  }
});
