import { BeltColor } from '@prisma/client';
import { hash } from 'bcrypt';
import { FastifyInstance } from 'fastify';
import z from 'zod';
import { VerificationCodeType, verifyAndInvalidateCode } from '../../cache/verification-cache';
import { prisma } from '../../libs/prisma';

export default function signupPractitioner(app: FastifyInstance) {
  const practitionerSchema = z.object({
    email: z.email(),
    password: z.string().min(6).max(100),
    name: z.string().max(150),
    birth: z.coerce.date(),
    contact: z.string(),
    responsibleName: z.string().max(150).optional(),
    responsibleContact: z.string().optional(),
    medicationOrAllergy: z.string().optional(),

    lastBelt: z.enum(BeltColor),
    lastBeltDate: z.coerce.date(),
    firstBeltDate: z.coerce.date().optional(),
    lastBeltDegrees: z
      .array(
        z.object({
          date: z.coerce.date(),
        })
      )
      .max(4, { error: 'Máximo de 4 divisas.' })
      .optional(),

    code: z.string().length(6),
  });

  app.post('/signup', async (req, rep) => {
    const {
      email,
      password,
      name,
      birth,
      contact,
      responsibleName,
      responsibleContact,
      medicationOrAllergy,
      lastBelt,
      lastBeltDate,
      firstBeltDate,
      lastBeltDegrees,
      code,
    } = practitionerSchema.parse(req.body);

    const codeVerificationReply = verifyAndInvalidateCode(email, VerificationCodeType.REGISTER, code);

    if (!codeVerificationReply.success) {
      const { success: _, ...replies } = codeVerificationReply;

      return rep.status(400).send(replies);
    }

    const existsPractitioner = await prisma.practitioner.findUnique({
      where: { email },
    });

    if (existsPractitioner) return rep.status(400).send({ message: 'Pratictioner already exists' });

    const hashPassword = await hash(password, 10);

    const whiteBeltDate = lastBelt === 'WHITE' ? lastBeltDate : firstBeltDate;

    if (!whiteBeltDate) {
      return rep.status(400).send({
        message: 'A data da primeira faixa precisa ser informada.',
      });
    }

    const newPractitioner = await prisma.practitioner.create({
      data: {
        email,
        password: hashPassword,
        name,
        birth,

        contact,
        responsibleName,
        responsibleContact,
        medicationOrAllergy,

        belts: {
          create: {
            color: 'WHITE',
            date: whiteBeltDate,
          },
        },
      },

      include: {
        belts: {
          include: {
            degrees: true,
          },
        },
      },
    });

    if (lastBelt != "WHITE") {
      await prisma.request.create({
        data: {
          type: "CREATE_BELT",
          requesterId: newPractitioner.id,
          payload: {
            color: lastBelt,
            date: lastBeltDate.toISOString(),
            degrees: lastBeltDegrees ? lastBeltDegrees : undefined
          }
        }
      })
    } else if (lastBeltDegrees && lastBeltDegrees.length > 0) {
      const whiteBelt = newPractitioner.belts[0]

      await prisma.request.create({
        data: {
          type: "EDIT_BELT",
          requesterId: newPractitioner.id,
          payload: {
            id: whiteBelt.id,
            color: "WHITE",
            before: {
              date: whiteBeltDate.toISOString(),
              degress: []
            },
            after: {
              date: whiteBeltDate.toISOString(),
              degrees: lastBeltDegrees
            }
          }
        }
      }) 
    }
    
    rep.status(200).send({
      message: 'OK',
    });
  });
}
