CREATE TABLE "language_attempts" (
	"id" serial PRIMARY KEY NOT NULL,
	"module_id" text NOT NULL,
	"paper" jsonb NOT NULL,
	"answers" jsonb NOT NULL,
	"plays" jsonb NOT NULL,
	"revealed" jsonb NOT NULL,
	"results" jsonb NOT NULL,
	"status" text NOT NULL,
	"score" integer,
	"model" text NOT NULL,
	"created_at" bigint NOT NULL,
	"updated_at" bigint NOT NULL,
	"finished_at" bigint
);
--> statement-breakpoint
CREATE INDEX "language_attempts_module" ON "language_attempts" USING btree ("module_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "language_attempts_open" ON "language_attempts" USING btree ("module_id") WHERE status = 'open';