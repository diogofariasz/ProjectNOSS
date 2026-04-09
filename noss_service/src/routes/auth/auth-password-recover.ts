import { hash } from 'bcrypt';
import { FastifyInstance } from 'fastify';
import z from 'zod';
import { VerificationCodeType, verifyAndInvalidateCode } from '../../cache/verification-cache';
import { prisma } from '../../libs/prisma';

export default function recoverPractitioner(app: FastifyInstance) {
  const changePasswordSchema = z.object({
    email: z.email(),
    password: z.string().min(8).max(60),
    code: z.string().length(6),
  });

  app.post('/recover', async (req, rep) => {
    const { email, password: newPassword, code } = changePasswordSchema.parse(req.body);

    if (!verifyAndInvalidateCode(email, VerificationCodeType.RESET_PASSWORD, code)) {
      return rep.status(400).send({ message: 'Código de verificação inválido.' });
    }

    const hashPassword = await hash(newPassword, 10);

    try {
      const { id } = await prisma.practitioner.update({
        where: {
          email,
        },
        data: {
          password: hashPassword,
        },
      });

      await prisma.authToken.deleteMany({
        where: {
          practitionerId: id,
        },
      });
    } catch (err) {
      rep.status(400).send({ message: 'E-mail not found.' });
    }

    return rep.status(200).send({ message: 'Password updated successfully.' });
  });
}
