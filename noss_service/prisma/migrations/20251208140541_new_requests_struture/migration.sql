/*
  Warnings:

  - You are about to drop the `BeltReview` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `DegreeReview` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "BeltReview";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "DegreeReview";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "Request" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "creationDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "message" TEXT,
    "reviewDate" DATETIME,
    "reviewerId" INTEGER,
    "requesterId" INTEGER NOT NULL,
    CONSTRAINT "Request_reviewerId_fkey" FOREIGN KEY ("reviewerId") REFERENCES "Practitioner" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Request_requesterId_fkey" FOREIGN KEY ("requesterId") REFERENCES "Practitioner" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Belt" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "color" TEXT NOT NULL,
    "practitionerId" INTEGER NOT NULL,
    CONSTRAINT "Belt_practitionerId_fkey" FOREIGN KEY ("practitionerId") REFERENCES "Practitioner" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Belt" ("color", "date", "id", "practitionerId") SELECT "color", "date", "id", "practitionerId" FROM "Belt";
DROP TABLE "Belt";
ALTER TABLE "new_Belt" RENAME TO "Belt";
CREATE UNIQUE INDEX "Belt_practitionerId_color_key" ON "Belt"("practitionerId", "color");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
