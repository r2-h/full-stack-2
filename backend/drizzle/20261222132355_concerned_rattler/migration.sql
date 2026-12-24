ALTER TABLE "test" ALTER COLUMN "id" DROP IDENTITY;--> statement-breakpoint
ALTER TABLE "test" ALTER COLUMN "id" SET DATA TYPE uuid USING gen_random_uuid();--> statement-breakpoint
ALTER TABLE "test" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "test" ALTER COLUMN "text" SET DATA TYPE varchar USING "text"::varchar;--> statement-breakpoint
ALTER TABLE "test" ALTER COLUMN "text" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "test" ALTER COLUMN "is_active" SET DEFAULT false;