import { BeltColor, Role } from '@prisma/client';
import { prisma } from './src/libs/prisma';

/**
 * Cria praticantes "Faixa X" com 0 a 4 divisas em todas as faixas
 */
export async function createFaixaUsers() {
  const baseBirth = new Date('1990-01-01');
  const baseBeltDate = new Date('2017-01-01');

  const belts: BeltColor[] = [
    BeltColor.WHITE,
    BeltColor.GRAY,
    BeltColor.YELLOW,
    BeltColor.ORANGE,
    BeltColor.GREEN,
    BeltColor.BLUE,
    BeltColor.PURPLE,
    BeltColor.BROWN,
    BeltColor.BLACK,
  ];

  for (const [beltIndex, beltColor] of belts.entries()) {
    for (let degreeCount = 0; degreeCount <= 4; degreeCount++) {
      const name =
        degreeCount === 0
          ? `Faixa ${beltColor} (Sem Divisa)`
          : `Faixa ${beltColor} ${degreeCount}º Grau`;

      const email = `${beltColor.toLowerCase()}-${degreeCount}@test.com`;

      const practitioner = await prisma.practitioner.upsert({
        where: { email },
        update: {},
        create: {
          email,
          password: 'hashed_password_fake',
          name,
          birth: new Date(
            baseBirth.getFullYear() - beltIndex,
            baseBirth.getMonth(),
            baseBirth.getDate()
          ),
          contact: '(11) 99999-0000',
          responsibleName: '',
          responsibleContact: '',
          medicationOrAllergy: '',
          role: Role.NORMAL,
        },
      });

      const belt = await prisma.belt.create({
        data: {
          color: beltColor,
          date: new Date(baseBeltDate.getFullYear() + beltIndex, 0, 1),
          practitionerId: practitioner.id,
        },
      });

      for (let i = 1; i <= degreeCount; i++) {
        await prisma.degree.create({
          data: {
            beltId: belt.id,
            date: new Date(
              baseBeltDate.getFullYear() + beltIndex,
              i * 2,
              1
            ),
          },
        });
      }

      console.log(`✔ Criado: ${name}`);
    }
  }
}

/**
 * Apaga TODOS os praticantes cujo nome começa com "Faixa"
 * (graus → faixas → practitioners)
 */
export async function deleteFaixaUsers() {
  // buscar ids dos practitioners
  const practitioners = await prisma.practitioner.findMany({
    where: {
      name: {
        startsWith: 'Faixa',
      },
    },
    select: { id: true },
  });

  if (practitioners.length === 0) {
    console.log('ℹ Nenhum usuário "Faixa" encontrado');
    return;
  }

  const practitionerIds = practitioners.map((p) => p.id);

  // buscar belts
  const belts = await prisma.belt.findMany({
    where: {
      practitionerId: { in: practitionerIds },
    },
    select: { id: true },
  });

  const beltIds = belts.map((b) => b.id);

  // apagar graus
  await prisma.degree.deleteMany({
    where: {
      beltId: { in: beltIds },
    },
  });

  // apagar faixas
  await prisma.belt.deleteMany({
    where: {
      id: { in: beltIds },
    },
  });

  // apagar practitioners
  await prisma.practitioner.deleteMany({
    where: {
      id: { in: practitionerIds },
    },
  });

  console.log(`🗑 ${practitionerIds.length} usuários "Faixa*" removidos`);
}


export async function createFaixaUsers2() {
  const TOTAL_PER_COMBINATION = 45

  const baseBirth = new Date('1990-01-01')
  const baseBeltDate = new Date('2017-01-01')

  const belts: BeltColor[] = [
    BeltColor.WHITE,
    BeltColor.GRAY,
    BeltColor.YELLOW,
    BeltColor.ORANGE,
    BeltColor.GREEN,
    BeltColor.BLUE,
    BeltColor.PURPLE,
    BeltColor.BROWN,
    BeltColor.BLACK,
  ]

  let created = 0

  for (const [beltIndex, beltColor] of belts.entries()) {
    for (let degreeCount = 0; degreeCount <= 4; degreeCount++) {
      for (let i = 0; i < TOTAL_PER_COMBINATION; i++) {
        const userIndex = `${beltColor}-${degreeCount}-${i}`

        const name =
          degreeCount === 0
            ? `Aluno ${beltColor} ${i + 1}`
            : `Aluno ${beltColor} ${degreeCount}º Grau ${i + 1}`

        const email = `${beltColor.toLowerCase()}-${degreeCount}-${i}@test.com`

        const birth = new Date(
          baseBirth.getFullYear() - beltIndex - (i % 5),
          i % 12,
          (i % 28) + 1
        )

        const practitioner = await prisma.practitioner.upsert({
          where: { email },
          update: {},
          create: {
            email,
            password: 'hashed_password_fake',
            name,
            birth,
            contact: '(11) 99999-0000',
            responsibleName: '',
            responsibleContact: '',
            medicationOrAllergy: '',
            role: Role.NORMAL,
          },
        })

        const belt = await prisma.belt.create({
          data: {
            color: beltColor,
            date: new Date(
              baseBeltDate.getFullYear() + beltIndex,
              i % 12,
              1
            ),
            practitionerId: practitioner.id,
          },
        })

        for (let d = 1; d <= degreeCount; d++) {
          await prisma.degree.create({
            data: {
              beltId: belt.id,
              date: new Date(
                baseBeltDate.getFullYear() + beltIndex,
                d * 2,
                1
              ),
            },
          })
        }

        created++
      }
    }
  }

  console.log(`✅ Seed finalizado: ${created} usuários criados`)
}

async function main() {
  await deleteFaixaUsers(); // limpa
  await createFaixaUsers2()
  // await createFaixaUsers(); // cria
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
