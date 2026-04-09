import { FastifyInstance } from 'fastify';
import z from 'zod';
import { generateAndStoreCode, hasCode, VerificationCodeType } from '../../cache/verification-cache';
import { transporter } from '../../libs/email';

export default function verificationCode(app: FastifyInstance) {
  const verificationCodeSchema = z.object({
    email: z.email(),
  });

  app.post('/verification', async (req, rep) => {
    const { email } = verificationCodeSchema.parse(req.body);

    if (hasCode(email, VerificationCodeType.REGISTER)) {
      return rep.status(200).send({ message: `Code already sent.` });
    }

    const code = generateAndStoreCode(email, VerificationCodeType.REGISTER);

    await transporter.sendMail({
      to: email,
      subject: 'Código de confirmação',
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
      <h1>Código de verificação: ${code}</h1>

      <p>Olá,</p>

      <p>Este é o seu código de verificação do NOSS.</p>

      <p>Insira o código acima na tela de verificação para continuar com a ação desejada.</p>

      <p class="obs">
        <span class="important">IMPORTANTE:</span> Não compartilhe seu código de segurança com
        ninguém. Ao divulgar seu código para outra pessoa, você coloca sua conta e seus dados em
        risco.
      </p>

      <p>
        Abraços,<br />
        Equipe NOSS
      </p>

      <p class="footer">
        Não responda a este e-mail diretamente. Você está recebendo esta mensagem porque a
        verificação em duas etapas foi necessária para continuar a ação solicitada.
      </p>
    </div>
  </body>
</html>
`,
    });

    return rep.status(200).send({ message: 'Code has been sent.' });
  });
}
