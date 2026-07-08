-- AlterTable
ALTER TABLE "Score" DROP COLUMN "level",
ADD COLUMN "questionIndex" INTEGER NOT NULL;
