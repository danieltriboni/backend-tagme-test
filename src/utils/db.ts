import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

(async () => {
  const mongoDB = await MongoMemoryServer.create();
  const uri = mongoDB.getUri();

  mongoose.connect(uri)
    .then(() => console.log('Conexão com MongoDB bem sucedida!'))
    .catch(err => console.error('Ocorreu um erro ao conectar ao MongoDB:', err));
})();
