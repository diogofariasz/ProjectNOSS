-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_AuthToken" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "refreshToken" TEXT NOT NULL,
    "refreshedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "practitionerId" INTEGER NOT NULL,
    CONSTRAINT "AuthToken_practitionerId_fkey" FOREIGN KEY ("practitionerId") REFERENCES "Practitioner" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_AuthToken" ("id", "practitionerId", "refreshToken", "refreshedAt") SELECT "id", "practitionerId", "refreshToken", "refreshedAt" FROM "AuthToken";
DROP TABLE "AuthToken";
ALTER TABLE "new_AuthToken" RENAME TO "AuthToken";
CREATE UNIQUE INDEX "AuthToken_refreshToken_key" ON "AuthToken"("refreshToken");
CREATE TABLE "new_BeltReview" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "situation" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "authorId" INTEGER,
    "beltId" INTEGER NOT NULL,
    CONSTRAINT "BeltReview_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Practitioner" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "BeltReview_beltId_fkey" FOREIGN KEY ("beltId") REFERENCES "Belt" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_BeltReview" ("authorId", "beltId", "date", "id", "message", "situation") SELECT "authorId", "beltId", "date", "id", "message", "situation" FROM "BeltReview";
DROP TABLE "BeltReview";
ALTER TABLE "new_BeltReview" RENAME TO "BeltReview";
CREATE TABLE "new_Degree" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "beltId" INTEGER NOT NULL,
    CONSTRAINT "Degree_beltId_fkey" FOREIGN KEY ("beltId") REFERENCES "Belt" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Degree" ("beltId", "date", "id") SELECT "beltId", "date", "id" FROM "Degree";
DROP TABLE "Degree";
ALTER TABLE "new_Degree" RENAME TO "Degree";
CREATE TABLE "new_DegreeReview" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "situation" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "authorId" INTEGER,
    "degreeId" INTEGER NOT NULL,
    CONSTRAINT "DegreeReview_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Practitioner" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "DegreeReview_degreeId_fkey" FOREIGN KEY ("degreeId") REFERENCES "Degree" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_DegreeReview" ("authorId", "date", "degreeId", "id", "message", "situation") SELECT "authorId", "date", "degreeId", "id", "message", "situation" FROM "DegreeReview";
DROP TABLE "DegreeReview";
ALTER TABLE "new_DegreeReview" RENAME TO "DegreeReview";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
