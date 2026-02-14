-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Checkins" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "idHabit" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,
    "date" DATETIME NOT NULL,
    CONSTRAINT "Checkins_idHabit_fkey" FOREIGN KEY ("idHabit") REFERENCES "Habit" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Checkins" ("count", "date", "id", "idHabit") SELECT "count", "date", "id", "idHabit" FROM "Checkins";
DROP TABLE "Checkins";
ALTER TABLE "new_Checkins" RENAME TO "Checkins";
CREATE INDEX "Checkins_idHabit_idx" ON "Checkins"("idHabit");
CREATE INDEX "Checkins_date_idx" ON "Checkins"("date");
CREATE UNIQUE INDEX "Checkins_idHabit_date_key" ON "Checkins"("idHabit", "date");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
