CREATE TABLE "language_lessons" (
	"module_id" text PRIMARY KEY NOT NULL,
	"lesson" jsonb NOT NULL,
	"model" text NOT NULL,
	"created_at" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "language_practice" (
	"module_id" text PRIMARY KEY NOT NULL,
	"answers" jsonb NOT NULL,
	"results" jsonb NOT NULL,
	"score" integer NOT NULL,
	"graded" text NOT NULL,
	"at" bigint NOT NULL
);
