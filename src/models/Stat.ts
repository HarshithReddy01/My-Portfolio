export interface StatInit {
  value: number;
  label: string;
  detail: string;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export class Stat {
  readonly value: number;
  readonly label: string;
  readonly detail: string;
  readonly decimals: number;
  readonly prefix: string;
  readonly suffix: string;

  constructor(init: StatInit) {
    this.value = init.value;
    this.label = init.label;
    this.detail = init.detail;
    this.decimals = init.decimals ?? 0;
    this.prefix = init.prefix ?? "";
    this.suffix = init.suffix ?? "";
  }

  format(current: number): string {
    return `${this.prefix}${current.toFixed(this.decimals)}${this.suffix}`;
  }

  get finalText(): string {
    return this.format(this.value);
  }
}
