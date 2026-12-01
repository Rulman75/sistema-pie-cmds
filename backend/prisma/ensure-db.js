const { Client } = require('pg');

(async () => {
  const client = new Client({
    connectionString: 'postgresql://cmds_admin:CmdsPostgres2026!@192.168.30.47:5432/postgres',
  });
  await client.connect();
  const res = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', ['bd_pie_cmds']);
  if (res.rowCount === 0) {
    await client.query('CREATE DATABASE bd_pie_cmds');
    console.log('Base de datos bd_pie_cmds creada exitosamente en 192.168.30.47');
  } else {
    console.log('Base de datos bd_pie_cmds ya existe en 192.168.30.47');
  }
  await client.end();
})().catch((err) => {
  console.error('Error creando BD:', err);
  process.exit(1);
});
