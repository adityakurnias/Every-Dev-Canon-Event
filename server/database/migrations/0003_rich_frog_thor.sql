ALTER TABLE "share_todos" DROP CONSTRAINT "share_todos_todoId_todos_id_fk";
--> statement-breakpoint
ALTER TABLE "share_todos" DROP CONSTRAINT "share_todos_userId_users_id_fk";
--> statement-breakpoint
ALTER TABLE "todos" DROP CONSTRAINT "todos_owner_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "todos" ALTER COLUMN "owner_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "share_todos" ADD COLUMN "updated_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "share_todos" ADD CONSTRAINT "share_todos_todoId_todos_id_fk" FOREIGN KEY ("todoId") REFERENCES "public"."todos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "share_todos" ADD CONSTRAINT "share_todos_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "todos" ADD CONSTRAINT "todos_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "share_todo_user_unique" ON "share_todos" USING btree ("todoId","userId");--> statement-breakpoint
CREATE INDEX "share_todos_todo_idx" ON "share_todos" USING btree ("todoId");--> statement-breakpoint
CREATE INDEX "share_todos_user_idx" ON "share_todos" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "todos_owner_idx" ON "todos" USING btree ("owner_id");