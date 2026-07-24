const IS_DEV = process.env.NODE_ENV !== 'production';

export function isAllowedClientOrigin(origin?: string): boolean {
  if (!origin) return true; // same-origin or non-browser requests
  if (IS_DEV) return true;  // allow all origins in development

  const staticAllowed = [
    process.env.CLIENT_URL,
    process.env.STITCH_URL,
    'http://localhost:5173',
    'http://localhost:3000',
  ].filter(Boolean) as string[];

  const extraOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
    : [];

  const allAllowed = [...staticAllowed, ...extraOrigins];

  if (allAllowed.includes(origin)) return true;

  // Allow Vercel preview & production deployments dynamically
  if (/\.vercel\.app$/.test(new URL(origin).hostname)) return true;

  return false;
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
