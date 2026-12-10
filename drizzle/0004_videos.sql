CREATE TABLE "language_videos" (
	"module_id" text PRIMARY KEY NOT NULL,
	"skipped" jsonb NOT NULL,
	"at" bigint NOT NULL
);
