import { SeededRandom } from "./SeededRandom";

export interface ContourPeak {
  x: number;
  y: number;
  radius: number;
  rings: number;
  stretchX?: number;
  stretchY?: number;
}

export interface ContourLine {
  id: string;
  d: string;
  ring: number;
  peak: number;
  emphasis: boolean;
}

interface Harmonic {
  frequency: number;
  amplitude: number;
  phase: number;
}

type Point = [number, number];

export class ContourField {
  private readonly random: SeededRandom;
  private readonly peaks: ContourPeak[];
  private readonly resolution: number;

  constructor(peaks: ContourPeak[], seed = 7, resolution = 90) {
    this.random = new SeededRandom(seed);
    this.peaks = peaks;
    this.resolution = resolution;
  }

  build(): ContourLine[] {
    const lines: ContourLine[] = [];
    this.peaks.forEach((peak, peakIndex) => {
      const harmonics = this.createHarmonics();
      for (let ring = 1; ring <= peak.rings; ring += 1) {
        const scale = ring / peak.rings;
        const radius = peak.radius * Math.pow(scale, 0.82);
        const points = this.sample(peak, radius, harmonics, scale);
        lines.push({
          id: `peak-${peakIndex}-ring-${ring}`,
          d: ContourField.toPath(points),
          ring,
          peak: peakIndex,
          emphasis: ring % 5 === 0,
        });
      }
    });
    return lines;
  }

  private createHarmonics(): Harmonic[] {
    return [2, 3, 5, 7].map((frequency, index) => ({
      frequency,
      amplitude: this.random.range(0.05, 0.13) / (index * 0.9 + 1),
      phase: this.random.range(0, Math.PI * 2),
    }));
  }

  private sample(peak: ContourPeak, radius: number, harmonics: Harmonic[], scale: number): Point[] {
    const points: Point[] = [];
    const stretchX = peak.stretchX ?? 1.2;
    const stretchY = peak.stretchY ?? 0.82;
    for (let index = 0; index < this.resolution; index += 1) {
      const angle = (index / this.resolution) * Math.PI * 2;
      const wobble = harmonics.reduce(
        (sum, harmonic) => sum + harmonic.amplitude * Math.sin(harmonic.frequency * angle + harmonic.phase + scale * 0.55),
        0,
      );
      const distance = radius * (1 + wobble * (0.45 + scale * 0.75));
      points.push([peak.x + Math.cos(angle) * distance * stretchX, peak.y + Math.sin(angle) * distance * stretchY]);
    }
    return points;
  }

  static toPath(points: Point[]): string {
    const count = points.length;
    const first = points[0];
    const segments: string[] = [`M${first[0].toFixed(1)},${first[1].toFixed(1)}`];
    for (let index = 0; index < count; index += 1) {
      const previous = points[(index - 1 + count) % count];
      const current = points[index];
      const next = points[(index + 1) % count];
      const after = points[(index + 2) % count];
      const c1x = current[0] + (next[0] - previous[0]) / 6;
      const c1y = current[1] + (next[1] - previous[1]) / 6;
      const c2x = next[0] - (after[0] - current[0]) / 6;
      const c2y = next[1] - (after[1] - current[1]) / 6;
      segments.push(
        `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${next[0].toFixed(1)},${next[1].toFixed(1)}`,
      );
    }
    return `${segments.join("")}Z`;
  }
}
