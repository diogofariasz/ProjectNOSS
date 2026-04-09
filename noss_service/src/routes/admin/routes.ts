import { FastifyInstance } from 'fastify';
import approveRequest from './admin-approve-request';
import getRequests from './admin-get-requests';
import rejectRequest from './admin-reject-request';
import getStudentsList from './admin-get-students-list';
import toggleRole from './admin-toggle-role';
import getInfo from './admin-get-info';
import getBelts from './admin-get-belts';

export default function adminRoutes(app: FastifyInstance) {
  app.register(approveRequest);
  app.register(rejectRequest);
  app.register(getRequests);
  app.register(getStudentsList);
  app.register(toggleRole);
  app.register(getInfo);
  app.register(getBelts);
}
