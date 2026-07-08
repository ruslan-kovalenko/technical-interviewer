-- CreateEnum
CREATE TYPE "AssessmentStatus" AS ENUM ('started', 'finished');

-- AlterTable
ALTER TABLE "Assessment" ADD COLUMN "status" "AssessmentStatus" NOT NULL DEFAULT 'started';
