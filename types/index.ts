export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  created_at?: string;
}

export interface Story {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  content: string;
  contributor_name: string;
  contributor_age?: string;
  contributor_location?: string;
  category_id?: string;
  category?: Category;
  featured_image: string;
  video_url?: string;
  audio_url?: string;
  published: boolean;
  featured?: boolean;
  tradition_slug?: string;
  created_at: string;
  updated_at?: string;
}

export interface StoryMedia {
  id: string;
  story_id: string;
  file_name: string;
  file_url: string;
  file_type: 'image' | 'video' | 'audio' | 'document';
  created_at?: string;
}

export interface Tradition {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  content: string;
  historical_significance?: string;
  key_elements?: string[];
  image_url: string;
  category: 'ceremonies' | 'festivals' | 'prayers' | 'food' | 'community';
  created_at?: string;
}

export interface Submission {
  id: string;
  contributor_name: string;
  email: string;
  title: string;
  story_content: string;
  category?: string;
  image_url?: string;
  consent_given: boolean;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  notes?: string;
}

export interface GamePuzzle {
  id: string;
  puzzle_date: string; // YYYY-MM-DD
  starting_word: string; // 4 letters e.g. "COLD"
  target_word: string; // 4 letters e.g. "FIRE"
  difficulty?: 'beginner' | 'moderate' | 'challenging';
  min_steps?: number;
  hint?: string;
  created_at?: string;
}

export interface GameState {
  currentWord: string;
  targetWord: string;
  history: string[];
  stepCount: number;
  isWon: boolean;
  error?: string;
  puzzleDate: string;
}

