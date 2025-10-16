import { 
  type User, 
  type InsertUser,
  type LocationRequest,
  type InsertLocationRequest,
  type FoodieApplication,
  type InsertFoodieApplication,
  type AdvertiserApplication,
  type InsertAdvertiserApplication,
  users,
  locationRequests,
  foodieApplications,
  advertiserApplications
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createLocationRequest(request: InsertLocationRequest): Promise<LocationRequest>;
  getAllLocationRequests(): Promise<LocationRequest[]>;
  
  createFoodieApplication(application: InsertFoodieApplication): Promise<FoodieApplication>;
  getAllFoodieApplications(): Promise<FoodieApplication[]>;
  
  createAdvertiserApplication(application: InsertAdvertiserApplication): Promise<AdvertiserApplication>;
  getAllAdvertiserApplications(): Promise<AdvertiserApplication[]>;
}

export class PostgresStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createLocationRequest(request: InsertLocationRequest): Promise<LocationRequest> {
    const result = await db.insert(locationRequests).values(request).returning();
    return result[0];
  }

  async getAllLocationRequests(): Promise<LocationRequest[]> {
    return await db.select().from(locationRequests).orderBy(desc(locationRequests.createdAt));
  }

  async createFoodieApplication(application: InsertFoodieApplication): Promise<FoodieApplication> {
    const result = await db.insert(foodieApplications).values(application).returning();
    return result[0];
  }

  async getAllFoodieApplications(): Promise<FoodieApplication[]> {
    return await db.select().from(foodieApplications).orderBy(desc(foodieApplications.createdAt));
  }

  async createAdvertiserApplication(application: InsertAdvertiserApplication): Promise<AdvertiserApplication> {
    const result = await db.insert(advertiserApplications).values(application).returning();
    return result[0];
  }

  async getAllAdvertiserApplications(): Promise<AdvertiserApplication[]> {
    return await db.select().from(advertiserApplications).orderBy(desc(advertiserApplications.createdAt));
  }
}

export const storage = new PostgresStorage();
