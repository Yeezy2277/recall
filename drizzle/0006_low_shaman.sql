CREATE TABLE "language_listening" (
	"module_id" text PRIMARY KEY NOT NULL,
	"section" jsonb NOT NULL,
	"model" text NOT NULL,
	"created_at" bigint NOT NULL
);
