const Fastify = require('fastify');
const path = require('path');
const fastify = Fastify({ logger: true });

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, '..', 'frontend'),
});

const carSchema = {
  type: 'object',
  required: ['make', 'model', 'year'],
  properties: {
    make: { type: 'string', minLength: 1 },
    model: { type: 'string', minLength: 1 },
    year: { 
      type: 'integer', 
      minimum: 1886, 
      maximum: new Date().getFullYear() 
    },
    owners: { 
      type: 'array', 
      items: { type: 'string' } 
    }
  },
  additionalProperties: false
};


fastify.get('/', async (request, reply) => {
  return reply.sendFile('index.html');
});


fastify.post('/cars', { schema: { body: carSchema } }, async (request, reply) => {
  const { make, model, year, owners } = request.body;
  

  return { 
    status: 'success',
    message: 'Автомобиль успешно зарегистрирован', 
    data: { make, model, year, owners } 
  };
});

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Сервер запущен: ${address}`);
});
// ... твой код со схемами ...

// const start = async () => {
//   try {
//     // ВАЖНО: Указываем host '0.0.0.0' для надежности
//     const address = await fastify.listen({ port: 3000, host: '0.0.0.0' });
//     console.log(`\n✅ СЕРВЕР ЗАПУЩЕН!`);
//     console.log(`🔗 Адрес: ${address}`);
//     console.log(`📂 HTML должен быть в папке: ${path.join(__dirname, 'public')}`); // Проверь имя папки!
//   } catch (err) {
//     console.error('❌ ОШИБКА ПРИ ЗАПУСКЕ:', err);
//     process.exit(1);
//   }
// };

// start();