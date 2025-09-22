import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('P@ssw0rd123', 10);
  await prisma.admin.upsert({
    where: { email: 'admin@kusda.local' },
    update: {},
    create: {
      email: 'admin@kusda.local',
      password: hashedPassword,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
