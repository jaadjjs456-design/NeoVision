
export interface PresetStyle {
  id: string;
  name: string;
  nameAr: string;
  promptSuffix: string;
  thumbnail: string;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}
