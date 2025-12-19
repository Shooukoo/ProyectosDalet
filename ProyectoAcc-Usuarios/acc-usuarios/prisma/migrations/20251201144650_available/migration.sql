-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "entryTime" TEXT NOT NULL,
    "exitTime" TEXT,
    "available" BOOLEAN NOT NULL DEFAULT true
);
INSERT INTO "new_User" ("entryTime", "exitTime", "id", "name") SELECT "entryTime", "exitTime", "id", "name" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE INDEX "User_available_idx" ON "User"("available");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
