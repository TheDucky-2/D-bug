/*
  Warnings:

  - You are about to drop the column `logoURL` on the `Organization` table. All the data in the column will be lost.
  - Added the required column `logo` to the `Organization` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Organization_logoURL_key";

-- AlterTable
ALTER TABLE "Organization" DROP COLUMN "logoURL",
ADD COLUMN     "logo" JSONB NOT NULL;
