import type { IconName } from "./IconName";
import type { ImageAsset } from "./ImageAsset";

export type MilestoneKind = "education" | "studio" | "leadership" | "community" | "event";

export interface MilestoneInit {
  period: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  points: string[];
  tags: string[];
  kind: MilestoneKind;
  current?: boolean;
  photo?: ImageAsset;
}

export class Milestone {
  readonly period: string;
  readonly title: string;
  readonly organization: string;
  readonly location: string;
  readonly summary: string;
  readonly points: string[];
  readonly tags: string[];
  readonly kind: MilestoneKind;
  readonly current: boolean;
  readonly photo: ImageAsset | null;

  constructor(init: MilestoneInit) {
    this.period = init.period;
    this.title = init.title;
    this.organization = init.organization;
    this.location = init.location;
    this.summary = init.summary;
    this.points = init.points;
    this.tags = init.tags;
    this.kind = init.kind;
    this.current = init.current ?? false;
    this.photo = init.photo ?? null;
  }

  get kindLabel(): string {
    return Milestone.labels[this.kind];
  }

  get icon(): IconName {
    return Milestone.icons[this.kind];
  }

  private static readonly labels: Record<MilestoneKind, string> = {
    education: "Education",
    studio: "Studio & community design",
    leadership: "Leadership & activities",
    community: "Clubs & community",
    event: "Conferences & events",
  };

  private static readonly icons: Record<MilestoneKind, IconName> = {
    education: "graduation",
    studio: "compass",
    leadership: "megaphone",
    community: "plant",
    event: "users",
  };
}

export interface ToolGroupInit {
  title: string;
  caption: string;
  icon: IconName;
  items: string[];
}

export class ToolGroup {
  readonly title: string;
  readonly caption: string;
  readonly icon: IconName;
  readonly items: string[];

  constructor(init: ToolGroupInit) {
    this.title = init.title;
    this.caption = init.caption;
    this.icon = init.icon;
    this.items = init.items;
  }
}
