import 'dotenv/config';
import fs from 'fs';
import { importarProfesionalesDesdeBuffer } from '../src/services/importProfesionales.service';
import { prisma } from '../src/lib/prisma';

async function main() {
  const filePath = 'C:\\Users\\rhormazabal\\Desktop\\PROFESIONALES_PIE.xlsx';
  const buf = fs.readFileSync(filePath);
  const stats = await importarProfesionalesDesdeBuffer(buf);
  console.log('=== RESULTADO IMPORTACIÓN PROFESIONALES_PIE.xlsx ===');
  console.log(JSON.stringify(stats, null, 2));

  const byEsp = await prisma.usuario.groupBy({ by: ['especialidad'], _count: true });
  const totalUsers = await prisma.usuario.count();
  console.log(`=== TOTAL USUARIOS EN bd_pie_cmds: ${totalUsers} ===`);
  console.table(byEsp.map((x) => ({ especialidad: x.especialidad, cantidad: x._count })));
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
