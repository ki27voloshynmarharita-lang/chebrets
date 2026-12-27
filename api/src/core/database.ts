import mongoose, { type Model, type Schema } from "mongoose";

import type { Failure } from "./failure.js";

const DUPLICATE_KEY = 11_000;
const CONNECT_TIMEOUT_MS = 5_000;
const SOCKET_TIMEOUT_MS = 20_000;

interface GuardedModel {
  name: string;
  properties: Record<string, object>;
}

const guardedModels: GuardedModel[] = [];

export function defineModel<Fields>(name: string, schema: Schema<Fields>, properties: GuardedModel["properties"]): Model<Fields> {
  guardedModels.push({ name, properties });

  return mongoose.model<Fields>(name, schema);
}

async function prepareCollection({ name, properties }: GuardedModel): Promise<void> {
  const model = mongoose.model(name);
  const required = Object.keys(properties);

  await model.createCollection();
  await mongoose.connection.db?.command({
    collMod: model.collection.collectionName,
    validator: { $jsonSchema: { bsonType: "object", required, properties } },
  });
  await model.createIndexes();
}

export async function connectDatabase(url: string): Promise<void> {
  mongoose.set({ autoIndex: false, autoCreate: false, bufferCommands: false, transactionAsyncLocalStorage: true });

  await mongoose.connect(url, { serverSelectionTimeoutMS: CONNECT_TIMEOUT_MS, socketTimeoutMS: SOCKET_TIMEOUT_MS });
  await Promise.all(guardedModels.map(prepareCollection));
}

export function disconnectDatabase(): Promise<void> {
  return mongoose.disconnect();
}

export function inTransaction<Result>(work: () => Promise<Result>): Promise<Result> {
  return mongoose.connection.transaction(work);
}

export function isDuplicateKey(error: unknown): boolean {
  return error instanceof mongoose.mongo.MongoServerError && error.code === DUPLICATE_KEY;
}

function duplicatedField(error: unknown): string | undefined {
  const { keyPattern } = error as { keyPattern?: Record<string, unknown> };

  return keyPattern && Object.keys(keyPattern)[0];
}

export async function uniqueOr<Result>(failure: Failure | ((field?: string) => Failure), work: Promise<Result>): Promise<Result> {
  try {
    return await work;
  } catch (error) {
    if (!isDuplicateKey(error)) {
      throw error;
    }
    throw typeof failure === "function" ? failure(duplicatedField(error)) : failure;
  }
}
