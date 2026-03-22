import 'dotenv/config'; // Essencial ser a primeira linha!
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

// 1. Criamos a conexão bruta com o PostgreSQL usando o driver 'pg'
const pool = new pg.Pool({ 
  connectionString: process.env.DATABASE_URL 
});

// 2. Criamos o adapter que faz a ponte entre o Prisma e o driver 'pg'
const adapter = new PrismaPg(pool as any);

// 3. Agora passamos o adapter para o Prisma. 
// Isso preenche o argumento que o TypeScript estava reclamando!
export const prisma = new PrismaClient({ adapter });