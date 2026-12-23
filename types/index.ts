export interface AdminUser {
  user_id: string;
  email?: string;
  display_name: string;
  role: 'admin' | 'editor';
  created_at?: string;
}

export interface EducationalTopic {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  short_description: string;
  content: string;
  image_url?: string | null;
  source_references?: string[];
  display_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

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
  display_contributor_name?: boolean;
  contributor_age?: string | null;
  contributor_location?: string | null;
  category_id?: string | null;
  category?: Category;
  featured_image?: string | null;
  video_url?: string | null;
  audio_url?: string | null;
  published: boolean;
  featured?: boolean;
  archived?: boolean;
  published_at?: string | null;
  tradition_slug?: string | null;
  linked_traditions?: Tradition[];
  media?: StoryMedia[];
  created_at: string;
  updated_at?: string;
}

export interface StoryMedia {
  id: string;
  story_id?: string | null;
  tradition_id?: string | null;
  file_name: string;
  storage_path?: string | null;
  file_url: string;
  file_type: 'image' | 'video' | 'audio' | 'document';
  caption?: string | null;
  alt_text?: string | null;
  display_order?: number;
  created_at?: string;
}

export interface Tradition {
  id: string;
  title: string;
  slug: string;
  subtitle?: string | null;
  description: string;
  content: string;
  historical_significance?: string | null;
  key_elements?: string[];
  related_traditions?: string[];
  image_url?: string | null;
  additional_media?: Array<{ url: string; caption?: string; alt?: string }>;
  category: 'ceremonies' | 'festivals' | 'prayers' | 'food' | 'community';
  display_order?: number;
  published?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface StorySubmission {
  id: string;
  title: string;
  story_content: string;
  contributor_name: string;
  display_name_consent: boolean;
  email?: string | null;
  related_tradition_slug?: string | null;
  category?: string | null;
  attachment_paths?: string[];
  signed_attachment_urls?: string[];
  image_url?: string | null;
  consent_given: boolean;
  status: 'pending' | 'approved' | 'published' | 'rejected' | 'archived';
  admin_notes?: string | null;
  published_story_id?: string | null;
  created_at: string;
  updated_at?: string;
}

export interface GamePuzzle {
  id: string;
  puzzle_date: string;
  starting_word: string;
  target_word: string;
  difficulty: 'beginner' | 'moderate' | 'challenging';
  min_steps: number;
  active?: boolean;
  metadata?: Record<string, unknown>;
  created_at?: string;
}
