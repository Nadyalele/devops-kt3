
const { Client } = require('pg');

const hasDatabaseConfig = Boolean(process.env.PGHOST);

(hasDatabaseConfig ? test : test.skip)(
  'connects to PostgreSQL and runs SELECT 1',
  async () => {
    const client = new Client({
      host: process.env.PGHOST,
      port: Number(process.env.PGPORT || 5432),
      user: process.env.PGUSER,
      password: process.env.PGPASSWORD,
      database: process.env.PGDATABASE,
    });

    await client.connect();

    try {
      const result = await client.query('SELECT 1 AS result');
      expect(result.rows[0].result).toBe(1);
    } finally {
      await client.end();
    }
  },
);
