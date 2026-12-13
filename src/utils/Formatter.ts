export class Formatter {
  static pad(value: number, length = 2): string {
    return String(value).padStart(length, "0");
  }

  static percent(part: number, whole: number): string {
    if (whole <= 0) {
      return "0%";
    }
    return `${Math.round((part / whole) * 100)}%`;
  }

  static prettyUrl(url: string): string {
    try {
      const parsed = new URL(url);
      const path = parsed.pathname.replace(/\/$/, "");
      return `${parsed.hostname.replace(/^www\./, "")}${path}`;
    } catch {
      return url;
    }
  }
}
