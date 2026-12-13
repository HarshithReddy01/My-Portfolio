import type { IconName } from "./IconName";
import type { ImageAsset } from "./ImageAsset";

export interface Hotspot {
  label: string;
  x: number;
  y: number;
  imageId?: string;
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProcessStep {
  title: string;
  text: string;
  icon: IconName;
}

export interface OverviewPoint {
  title: string;
  text: string;
  icon: IconName;
  highlight?: boolean;
}

export interface VoteResult {
  label: string;
  votes: number;
}

export interface ThemeWord {
  text: string;
  weight: number;
}

export interface TeamMember {
  name: string;
  role: string;
}

export interface TeamGroup {
  title: string;
  members: TeamMember[];
}

export interface ExternalLink {
  label: string;
  href: string;
  kicker: string;
}

export type SchemeId = "rustic" | "sports" | "eco";

export interface SchemeInit {
  id: SchemeId;
  title: string;
  tagline: string;
  color: string;
  summary: string;
  features: string[];
  plan: ImageAsset;
  views: ImageAsset[];
  hotspots: Hotspot[];
}

export class Scheme {
  readonly id: SchemeId;
  readonly title: string;
  readonly tagline: string;
  readonly color: string;
  readonly summary: string;
  readonly features: string[];
  readonly plan: ImageAsset;
  readonly views: ImageAsset[];
  readonly hotspots: Hotspot[];

  constructor(init: SchemeInit) {
    this.id = init.id;
    this.title = init.title;
    this.tagline = init.tagline;
    this.color = init.color;
    this.summary = init.summary;
    this.features = init.features;
    this.plan = init.plan;
    this.views = init.views;
    this.hotspots = init.hotspots;
  }

  get gallery(): ImageAsset[] {
    return [this.plan, ...this.views];
  }

  indexOf(imageId: string): number {
    return this.gallery.findIndex((image) => image.id === imageId);
  }
}

export class CommunityInsights {
  readonly votes: VoteResult[];
  readonly words: ThemeWord[];
  readonly elderTheme: string;

  constructor(votes: VoteResult[], words: ThemeWord[], elderTheme: string) {
    this.votes = votes;
    this.words = words;
    this.elderTheme = elderTheme;
  }

  get ranked(): VoteResult[] {
    return [...this.votes].sort((first, second) => second.votes - first.votes);
  }

  get total(): number {
    return this.votes.reduce((sum, item) => sum + item.votes, 0);
  }

  get max(): number {
    return Math.max(...this.votes.map((item) => item.votes));
  }

  share(item: VoteResult): number {
    return this.total > 0 ? item.votes / this.total : 0;
  }
}

export interface ProjectInit {
  title: string;
  accent: string;
  subtitle: string;
  summary: string;
  facts: ProjectFact[];
  overview: OverviewPoint[];
  principle: string;
  principleSource: string;
  process: ProcessStep[];
  community: ImageAsset[];
  insights: CommunityInsights;
  schemes: Scheme[];
  team: TeamGroup[];
  owner: string;
  links: ExternalLink[];
  panorama: ImageAsset;
  credit: string;
}

export class Project {
  readonly title: string;
  readonly accent: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly facts: ProjectFact[];
  readonly overview: OverviewPoint[];
  readonly principle: string;
  readonly principleSource: string;
  readonly process: ProcessStep[];
  readonly community: ImageAsset[];
  readonly insights: CommunityInsights;
  readonly schemes: Scheme[];
  readonly team: TeamGroup[];
  readonly owner: string;
  readonly links: ExternalLink[];
  readonly panorama: ImageAsset;
  readonly credit: string;

  constructor(init: ProjectInit) {
    this.title = init.title;
    this.accent = init.accent;
    this.subtitle = init.subtitle;
    this.summary = init.summary;
    this.facts = init.facts;
    this.overview = init.overview;
    this.principle = init.principle;
    this.principleSource = init.principleSource;
    this.process = init.process;
    this.community = init.community;
    this.insights = init.insights;
    this.schemes = init.schemes;
    this.team = init.team;
    this.owner = init.owner;
    this.links = init.links;
    this.panorama = init.panorama;
    this.credit = init.credit;
  }

  get fullTitle(): string {
    return `${this.title} ${this.accent}`;
  }

  get collaboratorCount(): number {
    return this.team.reduce((sum, group) => sum + group.members.length, 0);
  }

  get gallery(): ImageAsset[] {
    const lists = this.schemes.map((scheme) => scheme.views);
    const longest = Math.max(0, ...lists.map((list) => list.length));
    const interleaved: ImageAsset[] = [];
    for (let position = 0; position < longest; position += 1) {
      lists.forEach((list) => {
        const item = list[position];
        if (item) {
          interleaved.push(item);
        }
      });
    }
    const plans = this.schemes.map((scheme) => scheme.plan);
    return [...interleaved, ...plans, ...this.community];
  }
}
