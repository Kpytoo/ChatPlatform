import pgPromise from 'pg-promise';
const pgp = pgPromise();
const db = pgp('postgres://postgres:postgre@localhost:5432/testingdb');

try {
  const data = await db.one('SELECT * FROM testingtable WHERE name = $1', ["Charlie"]);
  console.log('NAME:', data.name);
  console.log('ID:', data.id);
} catch (error) {
  console.error('ERROR:', error);
}