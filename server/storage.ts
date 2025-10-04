import { 
  users, foodPosts, reservations, badges, userBadges,
  type User, type InsertUser, type UpsertUser, type FoodPost, type InsertFoodPost,
  type Reservation, type InsertReservation, type Badge, type InsertBadge,
  type UserBadge, type InsertUserBadge, type FoodPostWithDonor,
  type ReservationWithDetails, type UserWithBadges
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gt, sql, asc } from "drizzle-orm";
import bcrypt from "bcrypt";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, userData: Partial<InsertUser>): Promise<User | undefined>;
  getUserWithBadges(id: string): Promise<UserWithBadges | undefined>;
  updateUserPoints(userId: string, points: number): Promise<void>;

  // Food post methods
  createFoodPost(foodPost: InsertFoodPost): Promise<FoodPost>;
  getFoodPosts(limit?: number): Promise<FoodPostWithDonor[]>;
  getActiveFoodPosts(): Promise<FoodPostWithDonor[]>;
  getFoodPost(id: string): Promise<FoodPostWithDonor | undefined>;
  updateFoodPostStatus(id: string, isActive: boolean, isReserved?: boolean): Promise<void>;
  getFoodPostsByDonor(donorId: string): Promise<FoodPostWithDonor[]>;

  // Reservation methods
  createReservation(reservation: InsertReservation): Promise<Reservation>;
  getReservation(id: string): Promise<ReservationWithDetails | undefined>;
  getReservationsByUser(userId: string): Promise<ReservationWithDetails[]>;
  updateReservationStatus(id: string, status: string): Promise<void>;

  // Badge methods
  createBadge(badge: InsertBadge): Promise<Badge>;
  getBadges(): Promise<Badge[]>;
  awardBadge(userId: string, badgeId: string): Promise<UserBadge>;
  checkAndAwardBadges(userId: string): Promise<UserBadge[]>;

  // Leaderboard methods
  getLeaderboard(limit?: number): Promise<User[]>;
  getStats(): Promise<{ totalMeals: number; totalUsers: number; totalWasteSaved: number }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const hashedPassword = insertUser.password ? await bcrypt.hash(insertUser.password, 12) : undefined;
    const [user] = await db
      .insert(users)
      .values({ ...insertUser, password: hashedPassword })
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUser(id: string, userData: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({
        ...userData,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async getUserWithBadges(id: string): Promise<UserWithBadges | undefined> {
    const user = await db.query.users.findFirst({
      where: eq(users.id, id),
      with: {
        userBadges: {
          with: {
            badge: true,
          },
        },
      },
    });
    return user as UserWithBadges | undefined;
  }

  async updateUserPoints(userId: string, points: number): Promise<void> {
    await db
      .update(users)
      .set({ 
        points: sql`${users.points} + ${points}`,
        totalDonations: sql`CASE WHEN ${points} = 50 THEN ${users.totalDonations} + 1 ELSE ${users.totalDonations} END`,
        totalPickups: sql`CASE WHEN ${points} = 25 THEN ${users.totalPickups} + 1 ELSE ${users.totalPickups} END`
      })
      .where(eq(users.id, userId));
  }

  async createFoodPost(foodPost: InsertFoodPost): Promise<FoodPost> {
    const [post] = await db
      .insert(foodPosts)
      .values(foodPost)
      .returning();
    return post;
  }

  async getFoodPosts(limit: number = 50): Promise<FoodPostWithDonor[]> {
    const posts = await db.query.foodPosts.findMany({
      limit,
      orderBy: desc(foodPosts.createdAt),
      with: {
        donor: true,
        reservations: true,
      },
    });
    return posts as FoodPostWithDonor[];
  }

  async getActiveFoodPosts(): Promise<FoodPostWithDonor[]> {
    const posts = await db.query.foodPosts.findMany({
      where: and(
        eq(foodPosts.isActive, true),
        eq(foodPosts.isReserved, false),
        gt(foodPosts.availableUntil, new Date())
      ),
      orderBy: desc(foodPosts.createdAt),
      with: {
        donor: true,
        reservations: true,
      },
    });
    return posts as FoodPostWithDonor[];
  }

  async getFoodPost(id: string): Promise<FoodPostWithDonor | undefined> {
    const post = await db.query.foodPosts.findFirst({
      where: eq(foodPosts.id, id),
      with: {
        donor: true,
        reservations: true,
      },
    });
    return post as FoodPostWithDonor | undefined;
  }

  async updateFoodPostStatus(id: string, isActive: boolean, isReserved?: boolean): Promise<void> {
    const updateData: any = { isActive };
    if (isReserved !== undefined) {
      updateData.isReserved = isReserved;
    }
    await db
      .update(foodPosts)
      .set(updateData)
      .where(eq(foodPosts.id, id));
  }

  async getFoodPostsByDonor(donorId: string): Promise<FoodPostWithDonor[]> {
    const posts = await db.query.foodPosts.findMany({
      where: eq(foodPosts.donorId, donorId),
      orderBy: desc(foodPosts.createdAt),
      with: {
        donor: true,
        reservations: true,
      },
    });
    return posts as FoodPostWithDonor[];
  }

  async createReservation(reservation: InsertReservation): Promise<Reservation> {
    const [res] = await db
      .insert(reservations)
      .values(reservation)
      .returning();
    return res;
  }

  async getReservation(id: string): Promise<ReservationWithDetails | undefined> {
    const reservation = await db.query.reservations.findFirst({
      where: eq(reservations.id, id),
      with: {
        foodPost: {
          with: {
            donor: true,
            reservations: true,
          },
        },
        recipient: true,
      },
    });
    return reservation as ReservationWithDetails | undefined;
  }

  async getReservationsByUser(userId: string): Promise<ReservationWithDetails[]> {
    const userReservations = await db.query.reservations.findMany({
      where: eq(reservations.recipientId, userId),
      orderBy: desc(reservations.createdAt),
      with: {
        foodPost: {
          with: {
            donor: true,
            reservations: true,
          },
        },
        recipient: true,
      },
    });
    return userReservations as ReservationWithDetails[];
  }

  async updateReservationStatus(id: string, status: string): Promise<void> {
    await db
      .update(reservations)
      .set({ status })
      .where(eq(reservations.id, id));
  }

  async createBadge(badge: InsertBadge): Promise<Badge> {
    const [newBadge] = await db
      .insert(badges)
      .values(badge)
      .returning();
    return newBadge;
  }

  async getBadges(): Promise<Badge[]> {
    return await db.select().from(badges);
  }

  async awardBadge(userId: string, badgeId: string): Promise<UserBadge> {
    const [userBadge] = await db
      .insert(userBadges)
      .values({ userId, badgeId })
      .returning();
    return userBadge;
  }

  async checkAndAwardBadges(userId: string): Promise<UserBadge[]> {
    const user = await this.getUser(userId);
    if (!user) return [];

    const allBadges = await this.getBadges();
    const userBadgesList = await db.select().from(userBadges).where(eq(userBadges.userId, userId));
    const earnedBadgeIds = userBadgesList.map(ub => ub.badgeId);

    const newBadges: UserBadge[] = [];

    for (const badge of allBadges) {
      if (earnedBadgeIds.includes(badge.id)) continue;

      let shouldAward = false;

      switch (badge.type) {
        case 'donation':
          shouldAward = user.totalDonations >= badge.requirement;
          break;
        case 'pickup':
          shouldAward = user.totalPickups >= badge.requirement;
          break;
        case 'points':
          shouldAward = user.points >= badge.requirement;
          break;
      }

      if (shouldAward) {
        const newBadge = await this.awardBadge(userId, badge.id);
        newBadges.push(newBadge);
      }
    }

    return newBadges;
  }

  async getLeaderboard(limit: number = 20): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .orderBy(desc(users.points))
      .limit(limit);
  }

  async getStats(): Promise<{ totalMeals: number; totalUsers: number; totalWasteSaved: number }> {
    const [mealsResult] = await db
      .select({ total: sql<number>`sum(${foodPosts.quantity})` })
      .from(foodPosts)
      .where(eq(foodPosts.isActive, false));

    const [usersResult] = await db
      .select({ total: sql<number>`count(*)` })
      .from(users);

    const totalMeals = mealsResult?.total || 0;
    const totalUsers = usersResult?.total || 0;
    const totalWasteSaved = Math.round(totalMeals * 0.5); // Estimate: 0.5 kg per meal

    return {
      totalMeals: Number(totalMeals),
      totalUsers: Number(totalUsers),
      totalWasteSaved
    };
  }
}

export const storage = new DatabaseStorage();
