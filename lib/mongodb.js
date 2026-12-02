import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

export async function getMongoClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (
    globalForMongo.mongoClientPromise &&
    globalForMongo.mongoConnectionUri === uri
  ) {
    return globalForMongo.mongoClientPromise;
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  const clientPromise = client.connect().catch((error) => {
    if (globalForMongo.mongoClientPromise === clientPromise) {
      delete globalForMongo.mongoClientPromise;
      delete globalForMongo.mongoConnectionUri;
    }
    throw error;
  });

  globalForMongo.mongoConnectionUri = uri;
  globalForMongo.mongoClientPromise = clientPromise;
  return clientPromise;
}
