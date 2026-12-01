-- レッスンの ステップの 到達（run16 B・/admin の「どこで 止まったか」）
-- CreateTable
CREATE TABLE "LessonStepReach" (
    "userId" TEXT NOT NULL,
    "lessonNo" INTEGER NOT NULL,
    "step" INTEGER NOT NULL,
    "kind" TEXT NOT NULL,
    "reachedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LessonStepReach_pkey" PRIMARY KEY ("userId","lessonNo","step")
);

-- CreateIndex
CREATE INDEX "LessonStepReach_reachedAt_idx" ON "LessonStepReach"("reachedAt");

-- AddForeignKey
ALTER TABLE "LessonStepReach" ADD CONSTRAINT "LessonStepReach_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
