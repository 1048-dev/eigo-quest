-- FINAL 8: Stripe の サブスク（テストモード・フラグで 無効）。足すだけ（既存の 列・行は かえない）
-- AlterTable
ALTER TABLE "Parent" ADD COLUMN "stripeCustomerId" TEXT,
ADD COLUMN "stripeSubscriptionId" TEXT,
ADD COLUMN "trialEndsAt" TIMESTAMP(3),
ADD COLUMN "cancelAtPeriodEnd" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "billingUpdatedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "StripeEvent" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "processedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StripeEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "StripeEvent_processedAt_idx" ON "StripeEvent"("processedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Parent_stripeCustomerId_key" ON "Parent"("stripeCustomerId");

-- CreateIndex
CREATE UNIQUE INDEX "Parent_stripeSubscriptionId_key" ON "Parent"("stripeSubscriptionId");
