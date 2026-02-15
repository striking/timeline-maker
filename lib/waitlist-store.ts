type WaitlistEntry = {
  email: string;
  createdAt: string;
};

const waitlistEntries: WaitlistEntry[] = [];

export function addWaitlistEntry(email: string): {
  entry: WaitlistEntry;
  duplicate: boolean;
  total: number;
} {
  const normalizedEmail = email.toLowerCase().trim();
  const existing = waitlistEntries.find((entry) => entry.email === normalizedEmail);

  if (existing) {
    return {
      entry: existing,
      duplicate: true,
      total: waitlistEntries.length
    };
  }

  const newEntry: WaitlistEntry = {
    email: normalizedEmail,
    createdAt: new Date().toISOString()
  };

  waitlistEntries.push(newEntry);

  return {
    entry: newEntry,
    duplicate: false,
    total: waitlistEntries.length
  };
}

export function getWaitlistCount(): number {
  return waitlistEntries.length;
}
