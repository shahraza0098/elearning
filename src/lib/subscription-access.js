/**
 * Single source of truth for "can this user use the app?"
 *
 * Access is granted when either:
 *  - the trial window is current:  trialStartAt <= now < trialEndAt
 *  - the paid window is current:   currentPeriodStart <= now < currentPeriodEnd
 *
 * Dates are written by the RevenueCat webhook, so no Google/RevenueCat
 * call is needed at check time.
 */

const BLOCKED_STATUSES = ["EXPIRED", "PAUSED", "HALTED", "CANCELLED", "COMPLETED"];

function isWindowActive(start, end, now) {
  if (!end) return false;
  const endDate = new Date(end);
  if (endDate <= now) return false;
  if (start && new Date(start) > now) return false;
  return true;
}

export function getSubscriptionAccess(subscription, now = new Date()) {
  if (!subscription) {
    return { hasAccess: false, state: "NONE", accessEndsAt: null };
  }

  if (BLOCKED_STATUSES.includes(subscription.status)) {
    return { hasAccess: false, state: "EXPIRED", accessEndsAt: null };
  }

  if (isWindowActive(subscription.trialStartAt, subscription.trialEndAt, now)) {
    return {
      hasAccess: true,
      state: "TRIAL",
      accessEndsAt: new Date(subscription.trialEndAt).toISOString(),
    };
  }

  if (isWindowActive(subscription.currentPeriodStart, subscription.currentPeriodEnd, now)) {
    return {
      hasAccess: true,
      state: "ACTIVE",
      accessEndsAt: new Date(subscription.currentPeriodEnd).toISOString(),
    };
  }

  return {
    hasAccess: false,
    state: subscription.trialEndAt && !subscription.currentPeriodEnd ? "TRIAL_EXPIRED" : "EXPIRED",
    accessEndsAt: null,
  };
}
