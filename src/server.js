const http = require('node:http');
const { route } = require('./router');
const { sendError } = require('./utils');
const { withStorage } = require('./storage');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(
      `[${new Date(start).toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`
    );
  });

  try {
    await withStorage(() => route(req, res));
  } catch (error) {
    console.error(error.message);
    if (!res.headersSent) {
      sendError(res, 500, 'Internal server error');
    } else if (!res.writableEnded) {
      res.end();
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
