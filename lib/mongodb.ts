// lib/mongodb.ts
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
}

// Returns a connected client. Connection is deferred until first call —
// never runs at build time, only at request time.
export async function getMongoClient(): Promise<MongoClient> {
  if (process.env.NODE_ENV === "development") {
    // Reuse across hot reloads in dev to avoid exhausting the Atlas pool.
    if (!global._mongoClient) {
      global._mongoClient = await new MongoClient(uri).connect();
    }
    return global._mongoClient;
  }

  return new MongoClient(uri).connect();
}