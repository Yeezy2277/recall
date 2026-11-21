CREATE TABLE "lesson_progress" (
	"lesson_id" text PRIMARY KEY NOT NULL,
	"at" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "node_tests" (
	"node_id" text PRIMARY KEY NOT NULL,
	"at" bigint NOT NULL,
	"score" integer NOT NULL
);
