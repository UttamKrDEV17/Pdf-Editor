export const cacheControl = (maxAgeSeconds = 3600) => {
  return (req, res, next) => {
    res.set('Cache-Control', `public, max-age=${maxAgeSeconds}`);
    next();
  };
};
