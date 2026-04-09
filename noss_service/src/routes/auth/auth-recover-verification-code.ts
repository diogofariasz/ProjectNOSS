import { FastifyInstance } from 'fastify';
import z from 'zod';
import { generateAndStoreCode, hasCode, VerificationCodeType } from '../../cache/verification-cache';
import { transporter } from '../../libs/email';
import { prisma } from '../../libs/prisma';

export default function recoverVerificationCode(app: FastifyInstance) {
  const verificationCodeSchema = z.object({
    email: z.email(),
  });

  app.post('/recover-code', async (req, rep) => {
    const { email } = verificationCodeSchema.parse(req.body);

    if (hasCode(email, VerificationCodeType.RESET_PASSWORD)) {
      return rep.status(200).send({ message: `Code already sent.` });
    }

    // const practitioner = await prisma.practitioner.findUnique({
    //   where: {
    //     email
    //   }
    // })

    // if (!practitioner) {
    //   rep.send(400).send({
    //     message: 'Este usuário não existe'
    //   })
    // }

    const code = generateAndStoreCode(email, VerificationCodeType.RESET_PASSWORD);

    await transporter.sendMail({
      to: email,
      subject: 'Código de recuperação de senha',
      html: 
`<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Código de Verificação</title>

    <style>
      body {
        background: #f3f3f3;
        margin: 0;
        padding: 40px 0;
        font-family: Arial, sans-serif;
      }

      .container {
        width: 100%;
        max-width: 650px;
        background-color: #F5F4F4;
        margin: 0 auto;
        padding: 40px 50px;
        border-radius: 6px;
        box-sizing: border-box;
      }

      h1 {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 25px;
      }

      p {
        font-size: 15px;
        line-height: 1.6;
        color: #2A2727;
      }

      .obs {
        color: #403B3B;
      }

      .important {
        font-weight: bold;
      }

      .footer {
        margin-top: 40px;
        font-size: 11px;
        color: #6A6262;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>Código de recuperação de senha: ${code}</h1>

<p>Olá,</p>

<p>Recebemos uma solicitação para redefinir a senha da sua conta no NOSS.</p>

<p>
  Para continuar com a recuperação de senha, insira o código acima na tela de
  verificação.
</p>

<p class="obs">
  <span class="important">IMPORTANTE:</span> Não compartilhe este código com
  ninguém. A equipe do NOSS nunca solicitará seu código por e-mail, chat ou
  telefone. Ao divulgá-lo, você coloca sua conta em risco.
</p>

<p>
  Caso você não tenha solicitado a recuperação de senha, ignore este e-mail.
  Nenhuma alteração será feita na sua conta.
</p>

<p>
  Abraços,<br />
  Equipe NOSS
</p>

<p class="footer">
  Não responda a este e-mail diretamente. Esta é uma mensagem automática enviada
  para garantir a segurança da sua conta.
</p>

    </div>
  </body>
</html>
`,
    });

    return rep.status(200).send({ message: 'Code has been sent.' });
  });
}
