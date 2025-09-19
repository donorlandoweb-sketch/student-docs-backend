const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI;

console.log("🔍 URI que se está usando:", uri);

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  console.log("🔄 Intentando conectar a MongoDB Atlas...");
  try {
    await client.connect();
    console.log("✅ Conexión establecida");
    await client.db("admin").command({ ping: 1 });
    console.log("🏓 Ping exitoso: conexión confirmada");
  } catch (err) {
    console.error("❌ Error de conexión:", err);
  } finally {
    await client.close();
    console.log("🔚 Conexión cerrada");
  }
}

run();