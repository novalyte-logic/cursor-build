import express from 'express';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distPath, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error(
    '❌ Missing production build. Run "npm run build" before starting the server.'
  );
  process.exit(1);
}

const app = express();
app.disable('x-powered-by');

app.use(
  compression({
    threshold: 0,
  })
);

app.use(
  express.static(distPath, {
    index: false,
    maxAge: '1h',
    etag: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

app.get('*', (_req, res) => {
  res.sendFile(indexHtmlPath);
});

app.use((err, _req, res, _next) => {
  console.error('Unhandled server error:', err);
  res.status(500).send('Internal Server Error');
});

const port = Number(process.env.PORT) || 8080;
const host = '0.0.0.0';

app.listen(port, host, () => {
  console.log(`✅ Production server listening on http://${host}:${port}`);
});
