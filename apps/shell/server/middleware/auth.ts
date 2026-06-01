
import { getServerSession } from '#auth';
import { createError, defineEventHandler } from 'h3';

export default defineEventHandler(async (event) => {
  if (event.path.startsWith("/app/")) {
    const session = await getServerSession(event);
    if (!session) {
      throw createError({ statusCode: 401 });
    }
  }
});
