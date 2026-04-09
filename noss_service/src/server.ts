import "./env"; 
import { app } from './app';

export const isProd = process.env.NODE_ENV === 'production';

app
  .listen({
    port: 3333,
    // host: '0.0.0.0'
  })
  .then(() => {
    console.log('server running on http://localhost:3333');
    console.log('Is production:', isProd);
    // console.log(app.printRoutes());
  });