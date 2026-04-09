import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default function signoutPractitioner(app: FastifyInstance) {
  app.post('/signout', { preHandler: [verifyAuth] }, async (req, rep) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return rep.status(400).send({ message: 'Refresh token not found.' });
    }

    await prisma.authToken.deleteMany({
      where: {
        refreshToken,
      },
    });

    rep.clearCookie('refreshToken', { path: '/' });

    return rep.status(200).send({
      message: 'Has been logged out.',
    });
  });
}
