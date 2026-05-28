const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const roles = ['ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR', 'OPERATOR'];
  for (const r of roles) {
    await prisma.role.upsert({
      where: { name: r },
      update: {},
      create: { name: r, permissions: {} }
    });
  }

  const adminRole = await prisma.role.findUnique({ where: { name: 'ADMIN' } });
  const adminEmail = 'admin@corp.local';
  const passwordHash = await bcrypt.hash('admin123', 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { roleId: adminRole.id, isActive: true },
    create: {
      name: 'Администратор',
      email: adminEmail,
      passwordHash,
      roleId: adminRole.id,
      department: 'IT',
      isActive: true
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

