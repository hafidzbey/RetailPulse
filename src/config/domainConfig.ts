/**
 * RetailPulse — Domain Configuration
 * ----------------------------------
 * Single source of truth for the brand, product domain, and the headline
 * capabilities surfaced in the UI shell & README. Kept UNIQUE to
 * RetailPulse so the Material 3 theming stays domain-specific.
 */
export interface DomainConfig {
  /** Display brand name used in the header, README H1, and marketing copy. */
  appName: string;
  /** One-line product promise rendered under the brand. */
  tagline: string;
  /** Canonical product domain slug. */
  domain: string;
  /** Primary M3 hue key — drives the tonal accent across the workspace. */
  accent: 'green';
  /** Headline feature labels shown in the UI shell & README feature grid. */
  features: string[];
}

export const domainConfig: DomainConfig = {
  appName: 'RetailPulse',
  tagline: 'Live retail analytics & monitoring dashboard',
  domain: 'retail-analytics',
  accent: 'green',
  features: [
    'WebRTC video',
    'YOLO overlay',
    'Dwell & queue',
    'SQL aggregation',
  ],
};

export default domainConfig;
