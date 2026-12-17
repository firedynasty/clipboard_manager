// Local dev only (npm start): the dev server ignores the rewrites in vercel.json.
module.exports = function (app) {
  app.get('/time_clock', (req, res, next) => {
    req.url = '/time_clock.html';
    next();
  });
};
