const ALLOWED_ORIGINS = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  process.env.STITCH_URL || 'http://localhost:3000',
  'http://localhost:5173',
  'http://localhost:3000',
];

const IS_DEV = process.env.NODE_ENV !== 'production';

export function isAllowedClientOrigin(origin?: string): boolean {
  if (!origin) return true; // same-origin requests
  if (IS_DEV) return true;  // allow all origins in development
  return ALLOWED_ORIGINS.includes(origin);
}

export const corsOrigin = (
  origin: string | undefined,
  callback: (err: Error | null, allow?: boolean) => void
) => {
  if (isAllowedClientOrigin(origin)) {
    callback(null, true);
    return;
  }

  callback(new Error(`Origin ${origin} not allowed by CORS`));
};
