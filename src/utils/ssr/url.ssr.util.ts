import type { IURL } from '@redux/features/appSlice';
import type { IncomingMessage, ServerResponse } from 'http';

const get = (req: IncomingMessage): IURL => {
  const protocol =
    (req.headers['x-forwarded-proto'] as string)?.split(',')[0] ??
    'http';

  const host =
    (req.headers['x-forwarded-host'] as string)?.split(',')[0] ??
    req.headers.host ??
    'localhost';

  const pathname = req.url !== '/' ? req.url ?? '' : '';

  return {
    full: `${protocol}://${host}${pathname}`.replace(/\/$/, ''),
    base: `${protocol}://${host}`,
    asPath: pathname,
  };
};

const move = (res: ServerResponse<IncomingMessage>, newURL: string) => {
  res.writeHead(302, {
    Location: newURL,
  });

  return res.end();
};

export const UrlSSRUtil = {
  get,
  move,
};