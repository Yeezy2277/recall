CREATE TABLE "card_progress" (
	"slug" text PRIMARY KEY NOT NULL,
	"box" integer NOT NULL,
	"due" bigint NOT NULL,
	"last" bigint NOT NULL,
	"added" bigint NOT NULL,
	"reps" integer NOT NULL,
	"lapses" integer NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "review_log" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"action" text NOT NULL,
	"at" bigint NOT NULL
);
--> statement-breakpoint
CREATE INDEX "review_log_slug_at" ON "review_log" USING btree ("slug","at");