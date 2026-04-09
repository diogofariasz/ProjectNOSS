import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import { setRefreshTokenCookie, signTokens, verifyToken } from '../../utils/auth-tokens';

export default function refreshPractitioner(app: FastifyInstance) {
  app.post('/refresh', async (req, rep) => {
    const { refreshToken: refreshTokenCookie } = req.cookies;

    if (!refreshTokenCookie) {
      return rep.status(403).send({
        message: 'Cookie not found.',
      });
    }

    const { valid, value: refreshToken } = req.unsignCookie(refreshTokenCookie);

    if (!valid) {
      return rep.status(400).send({ error: 'Invalid cookie.' });
    }

    try {
      const { id } = verifyToken(refreshToken);

      const authToken = await prisma.authToken.findUnique({ where: { refreshToken } });

      if (!authToken) {
        return rep.status(400).send({
          message: 'Unknown token.',
        });
      }

      const [newAccessToken, newRefreshToken] = signTokens({ id });

      await prisma.authToken.update({
        where: {
          id: authToken.id,
        },
        data: {
          refreshToken: newRefreshToken,
          refreshedAt: new Date(),
        },
      });

      setRefreshTokenCookie(rep, newRefreshToken);

      return rep.status(200).send({
        accessToken: newAccessToken,
      });
    } catch {
      rep.status(400).send('Invalid token.');
    }
  });
}
