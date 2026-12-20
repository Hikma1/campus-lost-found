-- Migration: add_user_type
-- Adds UserType enum and userType column to users.
-- Existing rows automatically receive the default value 'university_member'.
-- No data is deleted or modified.

-- CreateEnum
CREATE TYPE "UserType" AS ENUM ('university_member', 'guest');

-- AlterTable
ALTER TABLE "users" ADD COLUMN "userType" "UserType" NOT NULL DEFAULT 'university_member';
