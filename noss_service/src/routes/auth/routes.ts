import { FastifyInstance } from 'fastify';
import recoverPractitioner from './auth-password-recover';
import refreshPractitioner from './auth-refresh-token';
import signinPractitioner from './auth-signin';
import signoutPractitioner from './auth-signout';
import signupPractitioner from './auth-signup';
import verificationCode from './auth-verification-code';
import recoverVerificationCode from './auth-recover-verification-code';

export default function authRoutes(app: FastifyInstance) {
  app.register(recoverPractitioner);
  app.register(recoverVerificationCode);
  app.register(refreshPractitioner);
  app.register(signinPractitioner);
  app.register(signoutPractitioner);
  app.register(signupPractitioner);
  app.register(verificationCode);
}
