-- CreateTable
CREATE TABLE "Habit" (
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
CREATE TABLE "Checkins" (
    "id" TEXT NOT NULL,
    "idHabit" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,
    "date" DATETIME NOT NULL,
    CONSTRAINT "Checkins_idHabit_fkey" FOREIGN KEY ("idHabit") REFERENCES "Habit" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Checkins_idHabit_idx" ON "Checkins"("idHabit");

-- CreateIndex
CREATE INDEX "Checkins_date_idx" ON "Checkins"("date");

-- CreateIndex
CREATE UNIQUE INDEX "Checkins_idHabit_date_key" ON "Checkins"("idHabit", "date");
