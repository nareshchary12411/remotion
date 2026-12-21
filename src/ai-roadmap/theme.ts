// Light, premium edu-tech palette. NO black backgrounds anywhere.
export const FONT = "'Segoe UI','Inter','Helvetica Neue',Arial,sans-serif";
export const C = {
  ink: '#0E1F4D',      // deep navy text (not black)
  inkSoft: '#3A4B7A',
  white: '#FFFFFF',
  blue: '#3B5BFF',
  indigo: '#6C47FF',
  cyan: '#00A8CC',
  teal: '#0FA37F',
  green: '#22B573',
  amber: '#FFB020',
  orange: '#F2711C',
  rose: '#F0456A',
  pink: '#E1306C',
  gold: '#E8A200',
};
export type Theme = {from: string; to: string; accent: string; accent2: string};
export const THEMES: Record<string, Theme> = {
  hook:   {from: '#F2F7FF', to: '#D5E3FF', accent: '#3B5BFF', accent2: '#00A8CC'},
  chaos:  {from: '#FFF3F0', to: '#FFD9D2', accent: '#F0456A', accent2: '#F2711C'},
  map:    {from: '#FFF8E6', to: '#FFE7B0', accent: '#E8A200', accent2: '#3B5BFF'},
  title:  {from: '#EEF3FF', to: '#CFDCFF', accent: '#3B5BFF', accent2: '#6C47FF'},
  s1: {from: '#EAF1FF', to: '#C9DCFF', accent: '#3B5BFF', accent2: '#00A8CC'},
  s2: {from: '#E6FBF4', to: '#BDEFDD', accent: '#0FA37F', accent2: '#3B5BFF'},
  s3: {from: '#F1ECFF', to: '#D6CAFF', accent: '#6C47FF', accent2: '#E1306C'},
  s4: {from: '#E4F7FF', to: '#BDE8F7', accent: '#0891B2', accent2: '#6C47FF'},
  s5: {from: '#FFF2E8', to: '#FFD9B8', accent: '#F2711C', accent2: '#6C47FF'},
  s6: {from: '#FFEBF4', to: '#FFCDE3', accent: '#E1306C', accent2: '#6C47FF'},
  s7: {from: '#EAF0F8', to: '#C8D8EE', accent: '#2563EB', accent2: '#0FA37F'},
  s8: {from: '#F2FBE3', to: '#D8EEA9', accent: '#4E9A06', accent2: '#3B5BFF'},
  fin:    {from: '#E8EEFF', to: '#C3D2FF', accent: '#6C47FF', accent2: '#3B5BFF'},
  secret: {from: '#FFF7DC', to: '#FFE49A', accent: '#E8A200', accent2: '#6C47FF'},
  end:    {from: '#EEF2FF', to: '#C7D4FF', accent: '#3B5BFF', accent2: '#6C47FF'},
};
// Safe area for Reels / Shorts / TikTok UI (1080x1920)
export const SAFE = {top: 250, bottom: 1480, left: 70, right: 960};
