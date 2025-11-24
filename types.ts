export interface ObstacleData {
  id: number;
  type: 'danger' | 'info' | 'safe';
  message: string;
  distance: string;
  source: string;
  position: [number, number, number];
}

export interface AudioSpot {
  id: number;
  author: string;
  type: 'official' | 'user';
  content: string;
  position: [number, number, number];
  color: string;
}

export interface SocialEvent {
  id: number;
  title: string;
  organizer: string;
  accessibilityScore: number;
  tags: string[];
  description: string;
  image: string;
}