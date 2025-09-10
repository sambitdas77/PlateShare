import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: text("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Replit Auth fields
  email: text("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  // Legacy fields (for migration compatibility)
  username: text("username").unique(),
  password: text("password"),
  fullName: text("full_name"),
  // App-specific fields
  userType: text("user_type").notNull().default('donor'), // 'donor', 'ngo', 'volunteer'
  phone: text("phone"),
  address: text("address"),
  points: integer("points").notNull().default(0),
  totalDonations: integer("total_donations").notNull().default(0),
  totalPickups: integer("total_pickups").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const foodPosts = pgTable("food_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  donorId: varchar("donor_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  foodType: text("food_type").notNull(), // 'prepared_meals', 'baked_goods', 'fresh_produce', 'dairy', 'other'
  quantity: integer("quantity").notNull(), // number of servings
  pickupAddress: text("pickup_address").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  availableUntil: timestamp("available_until").notNull(),
  contactPhone: text("contact_phone").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  isReserved: boolean("is_reserved").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const reservations = pgTable("reservations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  foodPostId: varchar("food_post_id").notNull().references(() => foodPosts.id),
  recipientId: varchar("recipient_id").notNull().references(() => users.id),
  status: text("status").notNull().default('pending'), // 'pending', 'confirmed', 'completed', 'cancelled'
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const badges = pgTable("badges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  requirement: integer("requirement").notNull(), // points or actions needed
  type: text("type").notNull(), // 'donation', 'pickup', 'points'
});

export const userBadges = pgTable("user_badges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  badgeId: varchar("badge_id").notNull().references(() => badges.id),
  earnedAt: timestamp("earned_at").notNull().defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  foodPosts: many(foodPosts),
  reservations: many(reservations),
  userBadges: many(userBadges),
}));

export const foodPostsRelations = relations(foodPosts, ({ one, many }) => ({
  donor: one(users, { fields: [foodPosts.donorId], references: [users.id] }),
  reservations: many(reservations),
}));

export const reservationsRelations = relations(reservations, ({ one }) => ({
  foodPost: one(foodPosts, { fields: [reservations.foodPostId], references: [foodPosts.id] }),
  recipient: one(users, { fields: [reservations.recipientId], references: [users.id] }),
}));

export const badgesRelations = relations(badges, ({ many }) => ({
  userBadges: many(userBadges),
}));

export const userBadgesRelations = relations(userBadges, ({ one }) => ({
  user: one(users, { fields: [userBadges.userId], references: [users.id] }),
  badge: one(badges, { fields: [userBadges.badgeId], references: [badges.id] }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  points: true,
  totalDonations: true,
  totalPickups: true,
  createdAt: true,
  updatedAt: true,
});

export const insertFoodPostSchema = createInsertSchema(foodPosts).omit({
  id: true,
  isActive: true,
  isReserved: true,
  createdAt: true,
});

export const insertReservationSchema = createInsertSchema(reservations).omit({
  id: true,
  status: true,
  createdAt: true,
});

export const insertBadgeSchema = createInsertSchema(badges).omit({
  id: true,
});

export const insertUserBadgeSchema = createInsertSchema(userBadges).omit({
  id: true,
  earnedAt: true,
});

// Types  
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type InsertFoodPost = z.infer<typeof insertFoodPostSchema>;
export type FoodPost = typeof foodPosts.$inferSelect;

export type InsertReservation = z.infer<typeof insertReservationSchema>;
export type Reservation = typeof reservations.$inferSelect;

export type InsertBadge = z.infer<typeof insertBadgeSchema>;
export type Badge = typeof badges.$inferSelect;

export type InsertUserBadge = z.infer<typeof insertUserBadgeSchema>;
export type UserBadge = typeof userBadges.$inferSelect;

// Extended types for API responses
export type FoodPostWithDonor = FoodPost & {
  donor: User;
  reservations: Reservation[];
};

export type ReservationWithDetails = Reservation & {
  foodPost: FoodPostWithDonor;
  recipient: User;
};

export type UserWithBadges = User & {
  userBadges: (UserBadge & { badge: Badge })[];
};
