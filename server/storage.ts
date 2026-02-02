import { db } from "./db";
import {
  subscribers,
  interests,
  type InsertSubscriber,
  type Subscriber,
  type InsertInterest,
  type Interest
} from "@shared/schema";

export interface IStorage {
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
  createInterest(interest: InsertInterest): Promise<Interest>;
}

export class DatabaseStorage implements IStorage {
  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    const [subscriber] = await db.insert(subscribers)
      .values(insertSubscriber)
      .onConflictDoNothing()
      .returning();
    return subscriber;
  }

  async createInterest(insertInterest: InsertInterest): Promise<Interest> {
    const [interest] = await db.insert(interests)
      .values(insertInterest)
      .returning();
    return interest;
  }
}

export const storage = new DatabaseStorage();
