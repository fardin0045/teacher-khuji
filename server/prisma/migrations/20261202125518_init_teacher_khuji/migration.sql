-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('GUARDIAN', 'TUTOR', 'ADMIN');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('PENDING', 'ACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY');

-- CreateEnum
CREATE TYPE "TutorVerificationStatus" AS ENUM ('NOT_SUBMITTED', 'PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "VerificationDocumentType" AS ENUM ('NATIONAL_ID', 'STUDENT_ID', 'ACADEMIC_CERTIFICATE', 'OTHER');

-- CreateEnum
CREATE TYPE "VerificationDocumentStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "Curriculum" AS ENUM ('NATIONAL', 'ENGLISH_VERSION', 'ENGLISH_MEDIUM', 'MADRASAH', 'O_LEVEL', 'A_LEVEL', 'ADMISSION', 'OTHER');

-- CreateEnum
CREATE TYPE "TeachingMedium" AS ENUM ('BANGLA', 'ENGLISH', 'BOTH');

-- CreateEnum
CREATE TYPE "TeachingMode" AS ENUM ('HOME', 'ONLINE', 'BOTH');

-- CreateEnum
CREATE TYPE "TutorGenderPreference" AS ENUM ('ANY', 'MALE', 'FEMALE');

-- CreateEnum
CREATE TYPE "TuitionRequestStatus" AS ENUM ('DRAFT', 'OPEN', 'PAUSED', 'FILLED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ApplicationStatus" AS ENUM ('PENDING', 'SHORTLISTED', 'TRIAL_REQUESTED', 'ACCEPTED', 'REJECTED', 'WITHDRAWN');

-- CreateEnum
CREATE TYPE "TrialBookingStatus" AS ENUM ('REQUESTED', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('SYSTEM', 'VERIFICATION', 'APPLICATION', 'BOOKING', 'TUITION', 'ACCOUNT');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "fullName" VARCHAR(120) NOT NULL,
    "phone" VARCHAR(20) NOT NULL,
    "email" VARCHAR(191),
    "passwordHash" TEXT,
    "role" "UserRole" NOT NULL,
    "status" "UserStatus" NOT NULL DEFAULT 'PENDING',
    "locale" VARCHAR(5) NOT NULL DEFAULT 'bn',
    "phoneVerifiedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GuardianProfile" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "preferredContactNote" VARCHAR(300),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "GuardianProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TutorProfile" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "headline" VARCHAR(160),
    "bio" VARCHAR(2000),
    "gender" "Gender",
    "profilePhotoKey" VARCHAR(500),
    "introVideoUrl" VARCHAR(500),
    "teachingExperienceYears" INTEGER NOT NULL DEFAULT 0,
    "expectedSalaryMin" INTEGER,
    "expectedSalaryMax" INTEGER,
    "verificationStatus" "TutorVerificationStatus" NOT NULL DEFAULT 'NOT_SUBMITTED',
    "isProfilePublished" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "TutorProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Institution" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(100) NOT NULL,
    "nameBn" VARCHAR(191) NOT NULL,
    "nameEn" VARCHAR(191) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Institution_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AcademicCredential" (
    "id" UUID NOT NULL,
    "tutorProfileId" UUID NOT NULL,
    "institutionId" UUID,
    "qualification" VARCHAR(120) NOT NULL,
    "institutionName" VARCHAR(191) NOT NULL,
    "department" VARCHAR(120),
    "graduationYear" INTEGER,
    "resultLabel" VARCHAR(60),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "AcademicCredential_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subject" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(80) NOT NULL,
    "nameBn" VARCHAR(100) NOT NULL,
    "nameEn" VARCHAR(100) NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Subject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Area" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(100) NOT NULL,
    "nameBn" VARCHAR(120) NOT NULL,
    "nameEn" VARCHAR(120) NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Area_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TutorSubject" (
    "id" UUID NOT NULL,
    "tutorProfileId" UUID NOT NULL,
    "subjectId" UUID NOT NULL,
    "classLevels" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TutorSubject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TutorArea" (
    "id" UUID NOT NULL,
    "tutorProfileId" UUID NOT NULL,
    "areaId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TutorArea_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationDocument" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "type" "VerificationDocumentType" NOT NULL,
    "storageKey" VARCHAR(500) NOT NULL,
    "originalFileName" VARCHAR(191) NOT NULL,
    "mimeType" VARCHAR(100) NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "checksumSha256" VARCHAR(64),
    "status" "VerificationDocumentStatus" NOT NULL DEFAULT 'PENDING',
    "rejectionReason" VARCHAR(500),
    "reviewedById" UUID,
    "submittedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "VerificationDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TuitionRequest" (
    "id" UUID NOT NULL,
    "guardianProfileId" UUID NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "description" VARCHAR(2000),
    "classLevel" VARCHAR(40) NOT NULL,
    "curriculum" "Curriculum" NOT NULL DEFAULT 'NATIONAL',
    "medium" "TeachingMedium" NOT NULL DEFAULT 'BANGLA',
    "areaId" UUID NOT NULL,
    "privateLocationNotes" VARCHAR(500),
    "daysPerWeek" INTEGER NOT NULL DEFAULT 3,
    "preferredMode" "TeachingMode" NOT NULL DEFAULT 'HOME',
    "preferredTutorGender" "TutorGenderPreference" NOT NULL DEFAULT 'ANY',
    "budgetMin" INTEGER,
    "budgetMax" INTEGER,
    "status" "TuitionRequestStatus" NOT NULL DEFAULT 'DRAFT',
    "publishedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "TuitionRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TuitionRequestSubject" (
    "id" UUID NOT NULL,
    "tuitionRequestId" UUID NOT NULL,
    "subjectId" UUID NOT NULL,

    CONSTRAINT "TuitionRequestSubject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Application" (
    "id" UUID NOT NULL,
    "tuitionRequestId" UUID NOT NULL,
    "tutorProfileId" UUID NOT NULL,
    "coverMessage" VARCHAR(1500),
    "proposedMonthlyFee" INTEGER,
    "status" "ApplicationStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Application_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrialBooking" (
    "id" UUID NOT NULL,
    "applicationId" UUID NOT NULL,
    "scheduledAt" TIMESTAMPTZ(6) NOT NULL,
    "status" "TrialBookingStatus" NOT NULL DEFAULT 'REQUESTED',
    "mode" "TeachingMode" NOT NULL DEFAULT 'HOME',
    "privateNotes" VARCHAR(500),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "TrialBooking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "type" "NotificationType" NOT NULL DEFAULT 'SYSTEM',
    "titleBn" VARCHAR(160) NOT NULL,
    "titleEn" VARCHAR(160) NOT NULL,
    "bodyBn" VARCHAR(500) NOT NULL,
    "bodyEn" VARCHAR(500) NOT NULL,
    "readAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" UUID NOT NULL,
    "actorId" UUID,
    "action" VARCHAR(100) NOT NULL,
    "entityType" VARCHAR(100) NOT NULL,
    "entityId" VARCHAR(100),
    "metadata" JSONB,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_role_status_idx" ON "User"("role", "status");

-- CreateIndex
CREATE INDEX "User_createdAt_idx" ON "User"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "GuardianProfile_userId_key" ON "GuardianProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "TutorProfile_userId_key" ON "TutorProfile"("userId");

-- CreateIndex
CREATE INDEX "TutorProfile_verificationStatus_isProfilePublished_idx" ON "TutorProfile"("verificationStatus", "isProfilePublished");

-- CreateIndex
CREATE INDEX "TutorProfile_expectedSalaryMin_expectedSalaryMax_idx" ON "TutorProfile"("expectedSalaryMin", "expectedSalaryMax");

-- CreateIndex
CREATE UNIQUE INDEX "Institution_slug_key" ON "Institution"("slug");

-- CreateIndex
CREATE INDEX "Institution_isActive_sortOrder_idx" ON "Institution"("isActive", "sortOrder");

-- CreateIndex
CREATE INDEX "AcademicCredential_tutorProfileId_idx" ON "AcademicCredential"("tutorProfileId");

-- CreateIndex
CREATE INDEX "AcademicCredential_institutionId_idx" ON "AcademicCredential"("institutionId");

-- CreateIndex
CREATE UNIQUE INDEX "Subject_slug_key" ON "Subject"("slug");

-- CreateIndex
CREATE INDEX "Subject_isActive_sortOrder_idx" ON "Subject"("isActive", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "Area_slug_key" ON "Area"("slug");

-- CreateIndex
CREATE INDEX "Area_isActive_sortOrder_idx" ON "Area"("isActive", "sortOrder");

-- CreateIndex
CREATE INDEX "TutorSubject_subjectId_idx" ON "TutorSubject"("subjectId");

-- CreateIndex
CREATE UNIQUE INDEX "TutorSubject_tutorProfileId_subjectId_key" ON "TutorSubject"("tutorProfileId", "subjectId");

-- CreateIndex
CREATE INDEX "TutorArea_areaId_idx" ON "TutorArea"("areaId");

-- CreateIndex
CREATE UNIQUE INDEX "TutorArea_tutorProfileId_areaId_key" ON "TutorArea"("tutorProfileId", "areaId");

-- CreateIndex
CREATE INDEX "VerificationDocument_userId_status_idx" ON "VerificationDocument"("userId", "status");

-- CreateIndex
CREATE INDEX "VerificationDocument_status_submittedAt_idx" ON "VerificationDocument"("status", "submittedAt");

-- CreateIndex
CREATE INDEX "TuitionRequest_status_areaId_createdAt_idx" ON "TuitionRequest"("status", "areaId", "createdAt");

-- CreateIndex
CREATE INDEX "TuitionRequest_guardianProfileId_createdAt_idx" ON "TuitionRequest"("guardianProfileId", "createdAt");

-- CreateIndex
CREATE INDEX "TuitionRequest_classLevel_curriculum_medium_idx" ON "TuitionRequest"("classLevel", "curriculum", "medium");

-- CreateIndex
CREATE INDEX "TuitionRequestSubject_subjectId_idx" ON "TuitionRequestSubject"("subjectId");

-- CreateIndex
CREATE UNIQUE INDEX "TuitionRequestSubject_tuitionRequestId_subjectId_key" ON "TuitionRequestSubject"("tuitionRequestId", "subjectId");

-- CreateIndex
CREATE INDEX "Application_tutorProfileId_status_createdAt_idx" ON "Application"("tutorProfileId", "status", "createdAt");

-- CreateIndex
CREATE INDEX "Application_tuitionRequestId_status_createdAt_idx" ON "Application"("tuitionRequestId", "status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Application_tuitionRequestId_tutorProfileId_key" ON "Application"("tuitionRequestId", "tutorProfileId");

-- CreateIndex
CREATE UNIQUE INDEX "TrialBooking_applicationId_key" ON "TrialBooking"("applicationId");

-- CreateIndex
CREATE INDEX "TrialBooking_scheduledAt_status_idx" ON "TrialBooking"("scheduledAt", "status");

-- CreateIndex
CREATE INDEX "Notification_userId_readAt_createdAt_idx" ON "Notification"("userId", "readAt", "createdAt");

-- CreateIndex
CREATE INDEX "AuditLog_actorId_createdAt_idx" ON "AuditLog"("actorId", "createdAt");

-- CreateIndex
CREATE INDEX "AuditLog_entityType_entityId_createdAt_idx" ON "AuditLog"("entityType", "entityId", "createdAt");

-- AddForeignKey
ALTER TABLE "GuardianProfile" ADD CONSTRAINT "GuardianProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorProfile" ADD CONSTRAINT "TutorProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AcademicCredential" ADD CONSTRAINT "AcademicCredential_tutorProfileId_fkey" FOREIGN KEY ("tutorProfileId") REFERENCES "TutorProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AcademicCredential" ADD CONSTRAINT "AcademicCredential_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorSubject" ADD CONSTRAINT "TutorSubject_tutorProfileId_fkey" FOREIGN KEY ("tutorProfileId") REFERENCES "TutorProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorSubject" ADD CONSTRAINT "TutorSubject_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorArea" ADD CONSTRAINT "TutorArea_tutorProfileId_fkey" FOREIGN KEY ("tutorProfileId") REFERENCES "TutorProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorArea" ADD CONSTRAINT "TutorArea_areaId_fkey" FOREIGN KEY ("areaId") REFERENCES "Area"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VerificationDocument" ADD CONSTRAINT "VerificationDocument_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VerificationDocument" ADD CONSTRAINT "VerificationDocument_reviewedById_fkey" FOREIGN KEY ("reviewedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TuitionRequest" ADD CONSTRAINT "TuitionRequest_guardianProfileId_fkey" FOREIGN KEY ("guardianProfileId") REFERENCES "GuardianProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TuitionRequest" ADD CONSTRAINT "TuitionRequest_areaId_fkey" FOREIGN KEY ("areaId") REFERENCES "Area"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TuitionRequestSubject" ADD CONSTRAINT "TuitionRequestSubject_tuitionRequestId_fkey" FOREIGN KEY ("tuitionRequestId") REFERENCES "TuitionRequest"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TuitionRequestSubject" ADD CONSTRAINT "TuitionRequestSubject_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Application" ADD CONSTRAINT "Application_tuitionRequestId_fkey" FOREIGN KEY ("tuitionRequestId") REFERENCES "TuitionRequest"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Application" ADD CONSTRAINT "Application_tutorProfileId_fkey" FOREIGN KEY ("tutorProfileId") REFERENCES "TutorProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrialBooking" ADD CONSTRAINT "TrialBooking_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "Application"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
