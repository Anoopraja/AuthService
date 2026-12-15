ALTER TABLE "developers" RENAME COLUMN "name" TO "username";
ALTER TABLE "developers" RENAME COLUMN "email" TO "gmail";
ALTER TABLE "developers" ADD COLUMN "phone" TEXT;

ALTER INDEX "developers_email_key" RENAME TO "developers_gmail_key";
CREATE UNIQUE INDEX "developers_phone_key" ON "developers"("phone");