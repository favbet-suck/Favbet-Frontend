const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const setupProxy = require('./config/webpack/setupProxy.cjs');
const webpackConfig = require('./config/webpack/webpack.config.cjs');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const app = express();
const config = webpackConfig(process.env, {});
const webpackOutputPath = config.output.path;
const PORT = process.env.PORT || 3001;

app.use(express.static(webpackOutputPath));

setupProxy(null, { app });

app.get('*', (req, res) => {
  res.sendFile(path.resolve(process.cwd(), 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(
    `Server is running in production mode at http://localhost:${PORT}`
  );
});
