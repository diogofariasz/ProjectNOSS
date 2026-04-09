import { FastifyInstance } from 'fastify';
import authRoutes from './auth/routes';
import profileRoutes from './profile/routes';
import adminRoutes from './admin/routes';

export default function routes(app: FastifyInstance) {
  app.register(authRoutes, { prefix: 'auth' });
  app.register(profileRoutes, { prefix: 'profile' });
  app.register(adminRoutes, { prefix: 'admin' });
}
