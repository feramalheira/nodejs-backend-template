import express, { type Express, type Request, type Response } from 'express';
import router from './routes/routes.ts';
import env from './config/env.ts';

const app: Express = express();

app.use(router);

app.listen(env.SERVER_PORT);

console.log(`Server started on port ${env.SERVER_PORT}`);
