import {
  mysqlTable,
  int,
  varchar,
  text,
  json,
  boolean,
  timestamp,
  mysqlEnum,
  uniqueIndex,
  index,
  type AnyMySqlColumn,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable(
  "users",
  {
    id: int("id").autoincrement().primaryKey(),
    clerkId: varchar("clerk_id", { length: 191 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (t) => ({
    clerkIdIdx: uniqueIndex("users_clerk_id_idx").on(t.clerkId),
    emailIdx: index("users_email_idx").on(t.email),
  }),
);

export const exams = mysqlTable(
  "exams",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 64 }).notNull(),
    name: varchar("name", { length: 191 }).notNull(),
    description: text("description"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    slugIdx: uniqueIndex("exams_slug_idx").on(t.slug),
  }),
);

export const competencies = mysqlTable(
  "competencies",
  {
    id: int("id").autoincrement().primaryKey(),
    examId: int("exam_id")
      .notNull()
      .references(() => exams.id),
    slug: varchar("slug", { length: 128 }).notNull(),
    name: varchar("name", { length: 191 }).notNull(),
    parentId: int("parent_id").references((): AnyMySqlColumn => competencies.id),
  },
  (t) => ({
    examSlugIdx: uniqueIndex("competencies_exam_slug_idx").on(t.examId, t.slug),
  }),
);

export const questions = mysqlTable(
  "questions",
  {
    id: int("id").autoincrement().primaryKey(),
    examId: int("exam_id")
      .notNull()
      .references(() => exams.id),
    competencyId: int("competency_id")
      .notNull()
      .references(() => competencies.id),
    stem: text("stem").notNull(),
    options: json("options").notNull(),
    correctIndex: int("correct_index").notNull(),
    difficulty: int("difficulty").notNull().default(3),
    explanation: text("explanation"),
    traps: json("traps"),
    signalPatterns: json("signal_patterns"),
    whyWrong: json("why_wrong"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    examIdx: index("questions_exam_idx").on(t.examId),
    competencyIdx: index("questions_competency_idx").on(t.competencyId),
  }),
);

export const sessionTypeEnum = mysqlEnum("type", [
  "diagnostic",
  "practice",
  "mock",
]);

export const sessions = mysqlTable(
  "sessions",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("user_id")
      .notNull()
      .references(() => users.id),
    examId: int("exam_id")
      .notNull()
      .references(() => exams.id),
    type: mysqlEnum("type", ["diagnostic", "practice", "mock"]).notNull(),
    startedAt: timestamp("started_at").defaultNow().notNull(),
    completedAt: timestamp("completed_at"),
    score: int("score"),
  },
  (t) => ({
    userIdx: index("sessions_user_idx").on(t.userId),
  }),
);

export const attempts = mysqlTable(
  "attempts",
  {
    id: int("id").autoincrement().primaryKey(),
    sessionId: int("session_id")
      .notNull()
      .references(() => sessions.id),
    questionId: int("question_id")
      .notNull()
      .references(() => questions.id),
    selectedIndex: int("selected_index").notNull(),
    isCorrect: boolean("is_correct").notNull(),
    timeSpentSeconds: int("time_spent_seconds").notNull().default(0),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    sessionIdx: index("attempts_session_idx").on(t.sessionId),
  }),
);

export const subscriptions = mysqlTable(
  "subscriptions",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("user_id")
      .notNull()
      .references(() => users.id),
    stripeCustomerId: varchar("stripe_customer_id", { length: 191 }).notNull(),
    stripeSubscriptionId: varchar("stripe_subscription_id", {
      length: 191,
    }).notNull(),
    examId: int("exam_id")
      .notNull()
      .references(() => exams.id),
    status: varchar("status", { length: 32 }).notNull(),
    currentPeriodEnd: timestamp("current_period_end"),
  },
  (t) => ({
    subIdIdx: uniqueIndex("subscriptions_stripe_sub_idx").on(
      t.stripeSubscriptionId,
    ),
    userIdx: index("subscriptions_user_idx").on(t.userId),
  }),
);
