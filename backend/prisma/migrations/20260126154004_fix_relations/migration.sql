/*
  Warnings:

  - You are about to drop the `Checkins` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Habit` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Checkins";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Habit";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "habits" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "type" BOOLEAN NOT NULL DEFAULT true,
    "target" INTEGER NOT NULL DEFAULT 1,
    "periodicity" TEXT NOT NULL DEFAULT 'DAILY',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isActive" BOOLEAN NOT NULL DEFAULT true
);

-- CreateTable
CREATE TABLE "checkins" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "idHabit" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,
    "date" DATETIME NOT NULL,
    CONSTRAINT "checkins_idHabit_fkey" FOREIGN KEY ("idHabit") REFERENCES "habits" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "checkins_idHabit_idx" ON "checkins"("idHabit");

-- CreateIndex
CREATE INDEX "checkins_date_idx" ON "checkins"("date");

-- CreateIndex
CREATE UNIQUE INDEX "checkins_idHabit_date_key" ON "checkins"("idHabit", "date");
