-- CreateEnum
CREATE TYPE "BugPriority" AS ENUM ('P1', 'P2', 'P3', 'P4');

-- CreateEnum
CREATE TYPE "BugSeverity" AS ENUM ('LOW', 'HIGH', 'MEDIUM', 'CRITICAL');

-- CreateTable
CREATE TABLE "Bug" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "severity" "BugSeverity" NOT NULL DEFAULT 'LOW',
    "priority" "BugPriority" NOT NULL DEFAULT 'P4',
    "screenshot" JSONB NOT NULL,
    "stackTrace" TEXT,
    "pageURL" TEXT,
    "environment" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,

    CONSTRAINT "Bug_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Bug" ADD CONSTRAINT "Bug_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
