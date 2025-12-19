-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Prueba" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "patientName" TEXT NOT NULL,
    "testType" TEXT NOT NULL,
    "testDate" TEXT NOT NULL,
    "result" TEXT NOT NULL,
    "notes" TEXT,
    "available" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Prueba" ("createdAt", "id", "notes", "patientName", "result", "testDate", "testType", "updatedAt") SELECT "createdAt", "id", "notes", "patientName", "result", "testDate", "testType", "updatedAt" FROM "Prueba";
DROP TABLE "Prueba";
ALTER TABLE "new_Prueba" RENAME TO "Prueba";
CREATE INDEX "Prueba_available_idx" ON "Prueba"("available");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
