import { compare } from 'bcrypt';
import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import { setRefreshTokenCookie, signTokens } from '../../utils/auth-tokens';

const MAX_SESSIONS = 2;
export default function signinPractitioner(app: FastifyInstance) {
  const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(6).max(100),
  });

  app.post('/signin', async (req, rep) => {
    const { email, password } = loginSchema.parse(req.body);

    const practitioner = await prisma.practitioner.findUnique({
      where: { email },
    });

    if (!practitioner) {
      return rep.status(400).send({ message: 'Incorrect email or password.' });
    }

    const isCorrectPassword = await compare(password, practitioner.password);

    if (!isCorrectPassword) {
      return rep.status(400).send({ message: 'Incorrect email or password.' });
    }

    const [accessToken, refreshToken] = signTokens({ id: practitioner.id });

    const lastSavedTokens = await prisma.authToken.findMany({
      where: { practitionerId: practitioner.id },
      orderBy: { refreshedAt: 'asc' },
    });

    if (lastSavedTokens.length >= MAX_SESSIONS) {
      await prisma.authToken.delete({
        where: { id: lastSavedTokens[0].id },
      });
    }

    await prisma.authToken.create({
      data: {
        practitionerId: practitioner.id,
        refreshToken,
      },
    });

    setRefreshTokenCookie(rep, refreshToken);

    return rep.status(200).send({
      id: practitioner.id,
      role: practitioner.role,
      accessToken,
    });
  });
}
