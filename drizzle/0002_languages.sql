CREATE TABLE "language_modules" (
	"module_id" text PRIMARY KEY NOT NULL,
	"steps" integer NOT NULL,
	"done_at" bigint,
	"score" integer,
	"at" bigint NOT NULL
);
