export type TimelineEvent = {
  id: string;
  title: string;
  detail: string;
  date: Date;
  dateLabel: string;
};

export type TimelineExample = {
  id: string;
  title: string;
  summary: string;
  prompt: string;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});

const MONTH_NAME_DATE =
  /\b((?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+\d{1,2},?\s+\d{4})\b/i;
const ISO_DATE = /\b(\d{4}-\d{2}-\d{2})\b/;
const SLASH_DATE = /\b(\d{1,2}\/\d{1,2}\/\d{4})\b/;

const GENERIC_FALLBACK_TITLES = [
  "Project kickoff",
  "Requirements finalized",
  "Build and review",
  "Launch"
];

export const timelineExamples: TimelineExample[] = [
  {
    id: "saas-launch",
    title: "SaaS Launch Sprint",
    summary: "Six-week launch plan for a new SaaS feature.",
    prompt: [
      "2026-03-01 Kickoff and team alignment",
      "2026-03-08 Finalize product requirements",
      "2026-03-22 Beta launch with design partners",
      "2026-04-05 Public launch and growth campaign"
    ].join("\n")
  },
  {
    id: "conference-plan",
    title: "Conference Production",
    summary: "Plan a two-month conference timeline.",
    prompt: [
      "March 3, 2026 Confirm venue and budget",
      "March 17, 2026 Lock speakers and agenda",
      "April 6, 2026 Open attendee registration",
      "April 28, 2026 Final logistics and staffing"
    ].join("\n")
  },
  {
    id: "fundraising-roadmap",
    title: "Fundraising Roadmap",
    summary: "Get investor-ready in 90 days.",
    prompt: [
      "02/20/2026 Update pitch deck and narrative",
      "03/05/2026 Prepare data room and metrics",
      "03/26/2026 Start partner meetings",
      "05/01/2026 Finalize lead investor and terms"
    ].join("\n")
  }
];

export function parseTimelineFromDescription(description: string): TimelineEvent[] {
  const lines = description
    .split(/\n|[;]/)
    .map((line) => line.trim())
    .filter(Boolean);

  const extractedEvents = lines
    .map(extractEventFromLine)
    .filter((item): item is Omit<TimelineEvent, "id" | "dateLabel"> => item !== null);

  if (extractedEvents.length === 0) {
    return buildFallbackEvents(lines);
  }

  return extractedEvents
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .map((event, index) => ({
      ...event,
      id: `${event.date.toISOString()}-${index}`,
      dateLabel: dateFormatter.format(event.date)
    }));
}

function extractEventFromLine(line: string): Omit<TimelineEvent, "id" | "dateLabel"> | null {
  const dateMatch = line.match(ISO_DATE) ?? line.match(MONTH_NAME_DATE) ?? line.match(SLASH_DATE);

  if (!dateMatch) {
    return null;
  }

  const parsedDate = parseDate(dateMatch[1]);
  if (!parsedDate) {
    return null;
  }

  const cleanedTitle = line
    .replace(dateMatch[1], "")
    .replace(/^[\-:|]+/, "")
    .replace(/\s{2,}/g, " ")
    .trim();

  return {
    title: cleanedTitle || "Milestone",
    detail: line,
    date: parsedDate
  };
}

function parseDate(value: string): Date | null {
  const normalized = ISO_DATE.test(value) ? `${value}T00:00:00` : value;
  const timestamp = Date.parse(normalized);

  if (Number.isNaN(timestamp)) {
    return null;
  }

  return new Date(timestamp);
}

function buildFallbackEvents(lines: string[]): TimelineEvent[] {
  const now = new Date();
  const candidateTitles = lines.length > 0 ? lines.slice(0, 6) : GENERIC_FALLBACK_TITLES;

  return candidateTitles.map((title, index) => {
    const eventDate = addDays(now, index * 10);
    const cleanTitle = title
      .replace(/^[\d.)\-\s]+/, "")
      .replace(/\s{2,}/g, " ")
      .trim();

    const finalTitle = cleanTitle || GENERIC_FALLBACK_TITLES[index] || `Milestone ${index + 1}`;

    return {
      id: `${eventDate.toISOString()}-${index}`,
      title: finalTitle,
      detail: `${finalTitle} (estimated)`,
      date: eventDate,
      dateLabel: dateFormatter.format(eventDate)
    };
  });
}

function addDays(sourceDate: Date, days: number): Date {
  const copy = new Date(sourceDate);
  copy.setDate(copy.getDate() + days);
  return copy;
}
