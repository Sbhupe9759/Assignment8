import 'dotenv/config';
import app from './app';

const port = parseInt(process.env.PORT || '4000', 10);

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`PrepTrade API listening on http://localhost:${port}`);
});
