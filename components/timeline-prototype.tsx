"use client";

import { FormEvent, useMemo, useState } from "react";
import { parseTimelineFromDescription, timelineExamples } from "@/lib/timeline-parser";

export function TimelinePrototype() {
  const [input, setInput] = useState(timelineExamples[0].prompt);
  const [activeExampleId, setActiveExampleId] = useState(timelineExamples[0].id);
  const [submittedText, setSubmittedText] = useState(timelineExamples[0].prompt);

  const events = useMemo(() => parseTimelineFromDescription(submittedText), [submittedText]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedText(input);
  }

  function applyExample(id: string) {
    const example = timelineExamples.find((item) => item.id === id);
    if (!example) return;
    setActiveExampleId(id);
    setInput(example.prompt);
    setSubmittedText(example.prompt);
  }

  return (
    <section id="prototype" className="section card">
      <div className="section-head">
        <p className="eyebrow">Interactive Prototype</p>
        <h2>Paste your project outline. Watch it become a visual timeline.</h2>
      </div>

      <div className="examples">
        {timelineExamples.map((example) => (
          <button
            key={example.id}
            type="button"
            className={`example-chip ${activeExampleId === example.id ? "active" : ""}`}
            onClick={() => applyExample(example.id)}
          >
            <strong>{example.title}</strong>
            <span>{example.summary}</span>
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="prototype-form">
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          rows={6}
          placeholder="Example: 2026-07-01 Kickoff..."
        />
        <button type="submit">Generate Timeline</button>
      </form>

      <div className="timeline-shell">
        {events.map((event, index) => (
          <div className="timeline-row" key={event.id}>
            <div className="timeline-date">{event.dateLabel}</div>
            <div className="timeline-node" />
            <div className="timeline-card">
              <p className="timeline-step">Milestone {index + 1}</p>
              <h3>{event.title}</h3>
              <p>{event.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
