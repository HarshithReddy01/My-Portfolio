import type { IconName } from "./IconName";
import type { ImageAsset } from "./ImageAsset";

export interface SourceLink {
  label: string;
  href: string;
}

export interface SemesterInit {
  term: "Fall" | "Spring";
  year: number;
  note?: string;
  source: SourceLink;
}

export class Semester {
  readonly term: "Fall" | "Spring";
  readonly year: number;
  readonly note: string;
  readonly source: SourceLink;

  constructor(init: SemesterInit) {
    this.term = init.term;
    this.year = init.year;
    this.note = init.note ?? "";
    this.source = init.source;
  }

  get label(): string {
    return `${this.term} ${this.year}`;
  }

  get isDistinguished(): boolean {
    return this.note.length > 0;
  }
}

export class DeansListRecord {
  readonly institution: string;
  readonly criteria: string;
  readonly semesters: Semester[];

  constructor(institution: string, criteria: string, semesters: Semester[]) {
    this.institution = institution;
    this.criteria = criteria;
    this.semesters = semesters;
  }

  get count(): number {
    return this.semesters.length;
  }

  get span(): string {
    const first = this.semesters[0];
    const last = this.semesters[this.semesters.length - 1];
    return first && last ? `${first.label} to ${last.label}` : "";
  }
}

export interface HonorInit {
  result: string;
  title: string;
  event: string;
  organization: string;
  date: string;
  location: string;
  description: string;
  icon: IconName;
  sources: SourceLink[];
  note?: string;
  image?: ImageAsset;
  featured?: boolean;
}

export class Honor {
  readonly result: string;
  readonly title: string;
  readonly event: string;
  readonly organization: string;
  readonly date: string;
  readonly location: string;
  readonly description: string;
  readonly icon: IconName;
  readonly sources: SourceLink[];
  readonly note: string;
  readonly image: ImageAsset | null;
  readonly featured: boolean;

  constructor(init: HonorInit) {
    this.result = init.result;
    this.title = init.title;
    this.event = init.event;
    this.organization = init.organization;
    this.date = init.date;
    this.location = init.location;
    this.description = init.description;
    this.icon = init.icon;
    this.sources = init.sources;
    this.note = init.note ?? "";
    this.image = init.image ?? null;
    this.featured = init.featured ?? false;
  }

  get key(): string {
    return `${this.title}-${this.date}`;
  }
}
