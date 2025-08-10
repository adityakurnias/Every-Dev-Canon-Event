CREATE TYPE "public"."role" AS ENUM('viewer', 'editor');--> statement-breakpoint
CREATE TABLE "share_todos" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "share_todos_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"todoId" integer,
	"userId" integer,
	"role" "role" DEFAULT 'viewer' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "todos" RENAME COLUMN "desription" TO "description";--> statement-breakpoint
ALTER TABLE "share_todos" ADD CONSTRAINT "share_todos_todoId_todos_id_fk" FOREIGN KEY ("todoId") REFERENCES "public"."todos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "share_todos" ADD CONSTRAINT "share_todos_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;