-- CreateTable
CREATE TABLE "Practitioner" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "birth" DATETIME NOT NULL,
    "contact" TEXT NOT NULL,
    "responsibleName" TEXT NOT NULL DEFAULT '',
    "responsibleContact" TEXT NOT NULL DEFAULT '',
    "medicationOrAllergy" TEXT NOT NULL DEFAULT '',
    "role" TEXT NOT NULL DEFAULT 'NORMAL',
    "creationDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Belt" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "color" TEXT NOT NULL,
    "practitionerId" INTEGER NOT NULL,
    CONSTRAINT "Belt_practitionerId_fkey" FOREIGN KEY ("practitionerId") REFERENCES "Practitioner" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BeltReview" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "situation" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "authorId" INTEGER,
    "beltId" INTEGER NOT NULL,
    CONSTRAINT "BeltReview_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Practitioner" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "BeltReview_beltId_fkey" FOREIGN KEY ("beltId") REFERENCES "Belt" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Degree" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "beltId" INTEGER NOT NULL,
    CONSTRAINT "Degree_beltId_fkey" FOREIGN KEY ("beltId") REFERENCES "Belt" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DegreeReview" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "situation" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "authorId" INTEGER,
    "degreeId" INTEGER NOT NULL,
    CONSTRAINT "DegreeReview_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Practitioner" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "DegreeReview_degreeId_fkey" FOREIGN KEY ("degreeId") REFERENCES "Degree" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AuthToken" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "refreshToken" TEXT NOT NULL,
    "refreshedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "practitionerId" INTEGER NOT NULL,
    CONSTRAINT "AuthToken_practitionerId_fkey" FOREIGN KEY ("practitionerId") REFERENCES "Practitioner" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Practitioner_email_key" ON "Practitioner"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Belt_practitionerId_color_key" ON "Belt"("practitionerId", "color");

-- CreateIndex
CREATE UNIQUE INDEX "AuthToken_refreshToken_key" ON "AuthToken"("refreshToken");
