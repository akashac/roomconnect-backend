/*
  Warnings:

  - Added the required column `firstName` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "AccommodationType" ADD VALUE 'SHARED_APARTMENT';

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ListingStatus" ADD VALUE 'PENDING_APPROVAL';
ALTER TYPE "ListingStatus" ADD VALUE 'RENTED';

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "UserType" ADD VALUE 'ROOM_PROVIDER';
ALTER TYPE "UserType" ADD VALUE 'LANDLORD';

-- AlterTable
ALTER TABLE "Listing" ADD COLUMN     "additionalCosts" DECIMAL(10,2),
ADD COLUMN     "apartmentSize" DOUBLE PRECISION,
ADD COLUMN     "balcony" BOOLEAN,
ADD COLUMN     "contractAvailable" BOOLEAN,
ADD COLUMN     "country" TEXT NOT NULL DEFAULT 'Germany',
ADD COLUMN     "dishwasher" BOOLEAN,
ADD COLUMN     "elevator" BOOLEAN,
ADD COLUMN     "floor" INTEGER,
ADD COLUMN     "genderPreference" TEXT,
ADD COLUMN     "internet" BOOLEAN,
ADD COLUMN     "kitchen" BOOLEAN,
ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ADD COLUMN     "maximumDurationMonths" INTEGER,
ADD COLUMN     "parking" BOOLEAN,
ADD COLUMN     "petsAllowed" BOOLEAN,
ADD COLUMN     "professionalPreferred" BOOLEAN,
ADD COLUMN     "roomSize" DOUBLE PRECISION,
ADD COLUMN     "smokingAllowed" BOOLEAN,
ADD COLUMN     "studentPreferred" BOOLEAN,
ADD COLUMN     "utilitiesIncluded" BOOLEAN,
ADD COLUMN     "washingMachine" BOOLEAN;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "about" TEXT,
ADD COLUMN     "country" TEXT NOT NULL DEFAULT 'Germany',
ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "jobTitle" TEXT,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "maximumBudget" DECIMAL(10,2),
ADD COLUMN     "preferredCity" TEXT,
ADD COLUMN     "preferredMoveIn" TIMESTAMP(3),
ADD COLUMN     "preferredType" "AccommodationType";
