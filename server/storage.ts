import { db } from "./db";
import {
  subscribers,
  type InsertSubscriber,
  type Subscriber
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
}

export class DatabaseStorage implements IStorage {
  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    const [subscriber] = await db.insert(subscribers)
      .values(insertSubscriber)
      .onConflictDoNothing() // Simple handling for duplicates
      .returning();
    return subscriber;
  }
}

export const storage = new DatabaseStorage();
