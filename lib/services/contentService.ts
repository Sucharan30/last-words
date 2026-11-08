import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';
import { sampleTraditions } from '@/lib/data/traditionsData';
import { sampleStories } from '@/lib/data/storiesData';
import { getDailyPuzzle } from '@/lib/data/puzzlesData';
import { Story, Tradition, Submission, GamePuzzle } from '@/types';

// In-memory / localStorage storage key for local submissions
const LOCAL_SUBMISSIONS_KEY = 'tlw_local_submissions';

export const contentService = {
  // Check backend mode
  isConfigured(): boolean {
    return isSupabaseConfigured();
  },

  // TRADITIONS
  async getTraditions(): Promise<Tradition[]> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('traditions')
          .select('*')
          .order('title', { ascending: true });

        if (!error && data && data.length > 0) {
          return data as Tradition[];
        }
      } catch (err) {
        console.warn('Falling back to local traditions data:', err);
      }
    }
    return sampleTraditions;
  },

  async getTraditionBySlug(slug: string): Promise<Tradition | null> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('traditions')
          .select('*')
          .eq('slug', slug)
          .single();

        if (!error && data) {
          return data as Tradition;
        }
      } catch (err) {
        console.warn('Falling back to local tradition lookup:', err);
      }
    }
    const found = sampleTraditions.find((t) => t.slug === slug);
    return found || null;
  },

  // STORIES
  async getStories(options?: {
    category?: string;
    traditionSlug?: string;
    search?: string;
    featuredOnly?: boolean;
  }): Promise<Story[]> {
    let stories: Story[] = [];

    if (isSupabaseConfigured() && supabase) {
      try {
        let query = supabase
          .from('stories')
          .select('*, category:categories(*)')
          .eq('published', true)
          .order('created_at', { ascending: false });

        if (options?.featuredOnly) {
          query = query.eq('featured', true);
        }
        if (options?.traditionSlug) {
          query = query.eq('tradition_slug', options.traditionSlug);
        }

        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          stories = data as Story[];
        } else {
          stories = sampleStories;
        }
      } catch (err) {
        console.warn('Falling back to local stories data:', err);
        stories = sampleStories;
      }
    } else {
      stories = sampleStories;
    }

    // Apply filtering
    if (options?.category && options.category !== 'all') {
      stories = stories.filter(
        (s) => s.category?.slug === options.category || s.category_id === options.category
      );
    }
    if (options?.traditionSlug) {
      stories = stories.filter((s) => s.tradition_slug === options.traditionSlug);
    }
    if (options?.featuredOnly) {
      stories = stories.filter((s) => s.featured);
    }
    if (options?.search && options.search.trim()) {
      const q = options.search.toLowerCase().trim();
      stories = stories.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.short_description.toLowerCase().includes(q) ||
          s.contributor_name.toLowerCase().includes(q) ||
          s.content.toLowerCase().includes(q)
      );
    }

    return stories;
  },

  async getStoryBySlug(slug: string): Promise<Story | null> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('stories')
          .select('*, category:categories(*)')
          .eq('slug', slug)
          .single();

        if (!error && data) {
          return data as Story;
        }
      } catch (err) {
        console.warn('Falling back to local story lookup:', err);
      }
    }
    const found = sampleStories.find((s) => s.slug === slug);
    return found || null;
  },

  // SUBMISSIONS
  async submitStory(submission: {
    contributor_name: string;
    email: string;
    title: string;
    story_content: string;
    category?: string;
    image_url?: string;
    consent_given: boolean;
  }): Promise<{ success: boolean; id: string; isLocalFallback: boolean; error?: string }> {
    if (!submission.consent_given) {
      return { success: false, id: '', isLocalFallback: false, error: 'Consent is required to submit a story.' };
    }
    if (!submission.title.trim() || !submission.story_content.trim()) {
      return { success: false, id: '', isLocalFallback: false, error: 'Story title and content are required.' };
    }

    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('submissions')
          .insert([
            {
              contributor_name: submission.contributor_name || 'Anonymous',
              email: submission.email || null,
              title: submission.title,
              story_content: submission.story_content,
              category: submission.category || 'General',
              image_url: submission.image_url || null,
              consent_given: true,
              status: 'pending',
            },
          ])
          .select()
          .single();

        if (!error && data) {
          return { success: true, id: data.id, isLocalFallback: false };
        }
        console.error('Supabase submission insert error:', error);
      } catch (err) {
        console.warn('Supabase submission failed, falling back to local:', err);
      }
    }

    // Local development storage fallback
    const localId = 'sub-' + Date.now();
    const newSubmission: Submission = {
      id: localId,
      contributor_name: submission.contributor_name || 'Anonymous',
      email: submission.email || '',
      title: submission.title,
      story_content: submission.story_content,
      category: submission.category || 'General',
      image_url: submission.image_url,
      consent_given: true,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    if (typeof window !== 'undefined') {
      try {
        const existingRaw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
        const existing: Submission[] = existingRaw ? JSON.parse(existingRaw) : [];
        existing.unshift(newSubmission);
        localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(existing));
      } catch (e) {
        console.warn('Could not save to localStorage:', e);
      }
    }

    return { success: true, id: localId, isLocalFallback: true };
  },

  // ADMIN: Get Submissions
  async getAdminSubmissions(): Promise<Submission[]> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('submissions')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data) {
          return data as Submission[];
        }
      } catch (err) {
        console.warn('Admin submissions fetch failed:', err);
      }
    }

    // Default sample submissions for admin testing
    const defaultSampleSubmissions: Submission[] = [
      {
        id: 'sub-sample-01',
        contributor_name: 'Banoo Cama',
        email: 'banoo.cama@example.com',
        title: 'Making Malido with My Mother on Jamshedi Navroz',
        story_content: 'Every year before sunrise on Navroz, my mother would bring out the heavy iron kadhai. She roasted whole wheat flour in pure desi ghee until the aroma filled the lane outside. She stirred the sweet jaggery syrup with crushed almonds, pistachios, and a whisper of cardamom. As children, we were tasked with peeling the almond skins after soaking them in warm water. She would sing old Gujarati couplets about spring. That taste and memory cannot be bought anywhere in the world.',
        category: 'culinary',
        consent_given: true,
        status: 'pending',
        created_at: '2026-11-05T08:30:00Z',
      },
      {
        id: 'sub-sample-02',
        contributor_name: 'Jamshed Master',
        email: 'jamshed.m@example.com',
        title: 'Learning the Kusti Prayer in Karachi',
        story_content: 'My grandfather was a strict teacher. Every evening after cricket on the street, I had to wash my hands and face at the courtyard tap and stand before the picture of Zarathustra. He would hold the ends of my wool kusti and guide my little fingers through the knotting sequence. "Tighten the knot like your word," he would say. Fifty years later in Toronto, I taught my own son the exact same way.',
        category: 'ceremonies',
        consent_given: true,
        status: 'pending',
        created_at: '2026-11-06T14:10:00Z',
      },
    ];

    if (typeof window !== 'undefined') {
      try {
        const existingRaw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
        if (existingRaw) {
          const userSubmissions: Submission[] = JSON.parse(existingRaw);
          return [...userSubmissions, ...defaultSampleSubmissions];
        }
      } catch (e) {
        // fallback
      }
    }

    return defaultSampleSubmissions;
  },

  // ADMIN: Update submission status
  async updateSubmissionStatus(id: string, status: 'approved' | 'rejected'): Promise<boolean> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase
          .from('submissions')
          .update({ status })
          .eq('id', id);

        if (!error) return true;
      } catch (err) {
        console.error('Error updating status in Supabase:', err);
      }
    }

    // Local update
    if (typeof window !== 'undefined') {
      try {
        const existingRaw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
        if (existingRaw) {
          const items: Submission[] = JSON.parse(existingRaw);
          const updated = items.map((sub) => (sub.id === id ? { ...sub, status } : sub));
          localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(updated));
        }
        return true;
      } catch (e) {
        console.error(e);
      }
    }
    return true;
  },

  // GAME PUZZLE
  async getDailyPuzzle(dateStr?: string): Promise<GamePuzzle> {
    const today = dateStr || new Date().toISOString().split('T')[0];

    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('game_puzzles')
          .select('*')
          .eq('puzzle_date', today)
          .single();

        if (!error && data) {
          return data as GamePuzzle;
        }
      } catch (err) {
        console.warn('Falling back to local puzzle:', err);
      }
    }

    return getDailyPuzzle(today);
  },
};

