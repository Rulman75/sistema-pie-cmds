import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const DEMO_RUTS = new Set(['106334471', '122222222', '133333333', '144444444', '155555555', '166666666', '177777777']);

async function main() {
  const usuarios = await prisma.usuario.findMany({
    select: { id: true, rut: true, mustChangePassword: true, ultimoAcceso: true },
  });

  // Agrupar por los primeros 4 dígitos del RUT para calcular el bcrypt solo 1 vez por prefijo (mucho más rápido)
  const hashCache = new Map<string, string>();
  let actualizados = 0;

  for (const u of usuarios) {
    if (DEMO_RUTS.has(u.rut) || u.ultimoAcceso) continue;
    const prefix4 = u.rut.slice(0, 4);
    let hash = hashCache.get(prefix4);
    if (!hash) {
      hash = await bcrypt.hash(prefix4, 10);
      hashCache.set(prefix4, hash);
    }
    await prisma.usuario.update({
      where: { id: u.id },
      data: { passwordHash: hash, mustChangePassword: true },
    });
    actualizados++;
  }

  console.log(`✓ Clave inicial (4 primeros dígitos del RUT + cambio obligatorio) aplicada a ${actualizados} funcionarios reales.`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
