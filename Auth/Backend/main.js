import Fastify from 'fastify';
import { prisma } from "./lib/prisma";
import { auth } from "./lib/auth";
import cors from '@fastify/cors';

const app = Fastify({
  //logger: true, // Gera logs automáticos das requisições no terminal
});

await app.register(cors,{
  // 1. Define quais domínios podem acessar a API
  origin:
    "http://localhost:5173",


  // 2. Métodos HTTP permitidos
  methods: ["GET", "POST", "PUT", "DELETE"],

  // 3. Headers que o frontend pode enviar
  allowedHeaders: ['Content-Type', 'Authorization'],

  // 4. ESSENCIAL para autenticação (Cookies/Sessions)
  credentials: true
})


app.get("/", async (req, reply) => {
  const users = await prisma.user.findMany();
  return users;
})


app.all("/api/auth/*", async (req, reply) => {

// 1. Montamos a URL completa (Protocolo + Host + Path)
  // Ex: http://localhost:3333/api/auth/sign-up/email
  const fullUrl = `${req.protocol}://${req.hostname}${req.url}`;

  // 2. Criamos um objeto de Request padrão que o Better Auth entende
  const request = new Request(fullUrl, {
    method: req.method,
    headers: req.headers,
    body: req.method !== "GET" && req.method !== "HEAD" 
      ? JSON.stringify(req.body) // Repassamos o body já parseado pelo Fastify
      : null,
  });

  // 3. Deixamos o Better Auth processar
  const res = await auth.handler(request);
  
  // 4. Devolvemos a resposta para o Fastify
  return reply.send(res);

});

// Rota para deletar usuário - FORA do /api/auth/*
app.delete("/api/users/delete/:id", async (request, reply) => {
  const { id } = request.params;

  //validando a sessão
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    return reply.status(400).send({ error: "Usuário não autenticado." })
  }

  //validando permissão
  if (session.user.id !== id){
    return reply.status(403).send({ error: "Usuário sem permissão." })
  }

  try {
    // 1. Usamos o Prisma diretamente para deletar
    // O Prisma 7 vai cuidar de apagar as sessões se você configurou o Cascade no schema
    await prisma.user.delete({
      where: { id }
    });

    return reply.status(200).send({ message: "Usuário apagado do Neon com sucesso!" });

  } catch (error) {
    console.error("Erro ao deletar:", error);
    
    // Se o ID não existir, o Prisma lança um erro P2025
    if (error.code === 'P2025') {
      return reply.status(404).send({ error: "Usuário não encontrado no banco." });
    }

    return reply.status(500).send({ error: "Erro interno ao apagar usuário." });
  }
});



// Função para iniciar o servidor
const start = async () => {
  try {
    // Escuta na porta 3333 (comum para backends Fastify/Node)
    // O host '0.0.0.0' é importante para funcionar em Docker/ambientes Linux
    await app.listen({ port: 3333 });
    
    console.log('🚀 Server running on http://localhost:3333');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();