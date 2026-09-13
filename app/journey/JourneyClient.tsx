"use client";

import { useState } from "react";
import { Briefcase, GraduationCap, Sparkles, Filter, Clock } from "lucide-react";
import { about, timeline, type TimelineItem } from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import ScreenNavigator from "@/components/ScreenNavigator";
import Reveal from "@/components/Reveal";
import { Badge } from "@/components/ui/8bit/badge";
import { Button } from "@/components/ui/8bit/button";
import { Card, CardContent } from "@/components/ui/8bit/card";

function QuestIcon({ kind }: { kind: TimelineItem["kind"] }) {
  const Icon = kind === "education" ? GraduationCap : Briefcase;

  return (
    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center bg-foreground text-background dark:bg-muted dark:text-foreground">
      <Icon className="size-3.5" aria-hidden="true" />
    </span>
  );
}

export default function JourneyClient() {
  const [filter, setFilter] = useState<"all" | TimelineItem["kind"]>("all");
  const filteredTimeline = timeline.filter(item => filter === "all" || item.kind === filter);
  const activeCount = timeline.filter((t) => t.current).length;
  const clearedCount = timeline.length - activeCount;

  return (
    <div className="min-h-screen">
      <PageHeader
        scene="journey"
        screenTag="QUEST LOG // SCREEN 02"
        title="The Quest Log"
        subtitle="Journey: Career, Web Clubs & Education at VIT Chennai"
        lead="Browse my roles, clubs and education. Open a timeline entry for details."
        badge={`${activeCount} Active · ${clearedCount} Cleared`}
        accentColor="text-primary"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="retro text-[8px] uppercase">
            <Clock className="mr-1 size-2.5" />
            2025 to 2026
          </Badge>
          <Badge variant="secondary" className="retro text-[8px] uppercase">
            <Sparkles className="mr-1 size-2.5" />
            VIT Chennai
          </Badge>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* Left Column: Briefing & Summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal className="px-2 lg:px-0">
              <div>
                <Card font="normal" className="[--card-spacing:--spacing(6)]">
                  <CardContent className="flex flex-col gap-6">
                    <div className="flex items-center justify-between border-b-2 border-dashed border-border pb-3">
                      <p className="retro text-[10px] text-accent uppercase">
                        Mission Briefing
                      </p>
                      <Badge className="text-[8px]">Undergrad</Badge>
                    </div>

                    <h2 className="retro text-xs leading-relaxed text-foreground sm:text-sm">
                      {about.lead}
                    </h2>

                    {about.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="text-sm leading-relaxed text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}

                    <div className="border-t-2 border-dashed border-border pt-4">
                      <p className="retro mb-3 text-[9px] text-muted-foreground uppercase">
                        Quick Milestones
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="border-2 border-border p-2.5">
                          <p className="retro text-xs font-bold text-primary">GSSoC&apos;26</p>
                          <p className="retro text-[8px] text-muted-foreground uppercase">AI / Agents Track</p>
                        </div>
                        <div className="border-2 border-border p-2.5">
                          <p className="retro text-xs font-bold text-primary">2 Clubs</p>
                          <p className="retro text-[8px] text-muted-foreground uppercase">Robotics &amp; Android</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Quest Log */}
          <div className="flex scroll-mt-24 flex-col gap-6">
            {/* Filter bar */}
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-border pb-4">
                <div className="flex items-center gap-1.5">
                  <Filter className="size-3.5 text-muted-foreground" />
                  <span className="retro text-[9px] text-muted-foreground uppercase">
                    Filter:
                  </span>
                </div>

                <div className="flex flex-wrap gap-5">
                  <Button
                    size="sm"
                    aria-pressed={filter === "all"}
                    variant={filter === "all" ? "default" : "outline"}
                    onClick={() => setFilter("all")}
                    className="h-7 text-[8px] uppercase"
                  >
                    All ({timeline.length})
                  </Button>
                  <Button
                    size="sm"
                    aria-pressed={filter === "work"}
                    variant={filter === "work" ? "default" : "outline"}
                    onClick={() => setFilter("work")}
                    className="h-7 text-[8px] uppercase"
                  >
                    Work &amp; Clubs ({timeline.filter((t) => t.kind === "work").length})
                  </Button>
                  <Button
                    size="sm"
                    aria-pressed={filter === "education"}
                    variant={filter === "education" ? "default" : "outline"}
                    onClick={() => setFilter("education")}
                    className="h-7 text-[8px] uppercase"
                  >
                    Education ({timeline.filter((t) => t.kind === "education").length})
                  </Button>
                </div>
              </div>
            </Reveal>

            <h2 className="retro text-sm">Timeline</h2>
            <ol className="ml-3 space-y-5 border-l-4 border-primary pl-6">
              {filteredTimeline.map((item, i) => (
                <li key={item.org + item.role} className="relative">
                  <span className="absolute -left-10 top-3"><QuestIcon kind={item.kind} /></span>
                  <details open={i === 0} className="border-2 border-foreground bg-card p-4 shadow-[4px_4px_0_var(--border)]">
                    <summary className="cursor-pointer">
                      <span className="text-sm font-bold text-primary">{item.period}</span>
                      {item.current && <Clock aria-label="Current" className="ml-2 inline size-4" />}
                      <span className="mt-2 block font-bold">{item.role}</span>
                      <span className="text-sm text-muted-foreground">{item.org}</span>
                    </summary>
                    <p className="mt-4 border-t-2 border-dashed pt-4 text-sm leading-6">{item.summary}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{item.meta}</p>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <ScreenNavigator currentId="journey" />
    </div>
  );
}
