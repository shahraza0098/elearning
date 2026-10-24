import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { requireStudent } from "./require-student";
import { getSubscriptionAccess } from "./subscription-access";

const CODES = {
  NONE: ["Subscription required.", "SUBSCRIPTION_REQUIRED"],
  TRIAL_EXPIRED: ["Your trial has expired.", "TRIAL_EXPIRED"],
  EXPIRED: ["Subscription expired.", "SUBSCRIPTION_EXPIRED"],
};

export async function requireActiveSubscription(request) {
  const authResult = await requireStudent(request);

  if (authResult.error) {
    return authResult;
  }

  const { user } = authResult;

  const subscription = await prisma.subscription.findUnique({
    where: { userId: user.id },
    include: { plan: true },
  });

  const access = getSubscriptionAccess(subscription);

  if (!access.hasAccess) {
    const [message, code] = CODES[access.state] ?? CODES.EXPIRED;
    return {
      error: NextResponse.json({ message, code }, { status: 403 }),
    };
  }

  return { user, subscription, access };
}
