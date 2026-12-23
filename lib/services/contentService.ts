import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { fallbackEducationalTopics } from '@/lib/data/educationalTopicsData';
import { fallbackTraditions } from '@/lib/data/traditionsData';
import { EducationalTopic, Story, Tradition, Category } from '@/types';

function getClient(useServer: boolean) {
  if (!isSupabaseConfigured()) return null;
  if (useServer) {
    try {
      return createServerSupabaseClient();
    } catch {
      return supabase;
    }
  }
  return supabase;
}

export const contentService = {
  // EDUCATIONAL TOPICS (Beliefs & Zoroastrianism CMS)
  async getEducationalTopics(useServer = false): Promise<{
    data: EducationalTopic[];
    error?: string;
  }> {
    const client = getClient(useServer);
    if (client) {
      try {
        const { data, error } = await client
          .from('educational_topics')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true });

        if (!error && data) {
          return { data: data as EducationalTopic[] };
        }
        console.error('Supabase educational_topics query error:', error?.message);
      } catch (err) {
        console.error('Error fetching educational topics:', err);
      }
    }
    return { data: fallbackEducationalTopics };
  },

  async getEducationalTopicBySlug(slug: string, useServer = false): Promise<EducationalTopic | null> {
    const client = getClient(useServer);
    if (client) {
      try {
        const { data, error } = await client
          .from('educational_topics')
          .select('*')
          .eq('slug', slug)
          .eq('published', true)
          .single();

        if (!error && data) {
          return data as EducationalTopic;
        }
      } catch (err) {
        console.error('Error fetching topic by slug:', err);
      }
    }
    return fallbackEducationalTopics.find((t) => t.slug === slug) || null;
  },

  // TRADITIONS
  async getTraditions(useServer = false): Promise<Tradition[]> {
    const client = getClient(useServer);
    if (client) {
      try {
        const { data, error } = await client
          .from('traditions')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true });

        if (!error && data) {
          return data as Tradition[];
        }
        console.error('Supabase traditions query error:', error?.message);
      } catch (err) {
        console.error('Error fetching traditions:', err);
      }
    }
    return fallbackTraditions;
  },

  async getTraditionBySlug(slug: string, useServer = false): Promise<Tradition | null> {
    const client = getClient(useServer);
    if (client) {
      try {
        const { data, error } = await client
          .from('traditions')
          .select('*')
          .eq('slug', slug)
          .eq('published', true)
          .single();

        if (!error && data) {
          return data as Tradition;
        }
      } catch (err) {
        console.error('Error fetching tradition by slug:', err);
      }
    }
    return fallbackTraditions.find((t) => t.slug === slug) || null;
  },

  // CATEGORIES
  async getCategories(useServer = false): Promise<Category[]> {
    const client = getClient(useServer);
    if (client) {
      try {
        const { data, error } = await client
          .from('categories')
          .select('*')
          .order('name', { ascending: true });

        if (!error && data) {
          return data as Category[];
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    }
    return [];
  },

  // STORIES (Only genuine published stories from Supabase; never fabricated!)
  async getStories(
    options?: {
      categorySlug?: string;
      traditionSlug?: string;
      search?: string;
      featuredOnly?: boolean;
    },
    useServer = false
  ): Promise<{ data: Story[]; error?: string }> {
    const client = getClient(useServer);
    if (!client) {
      return { data: [] };
    }

    try {
      let query = client
        .from('stories')
        .select('*, category:categories(*)')
        .eq('published', true)
        .eq('archived', false)
        .order('featured', { ascending: false })
        .order('published_at', { ascending: false, nullsFirst: false })
        .order('created_at', { ascending: false });

      if (options?.featuredOnly) {
        query = query.eq('featured', true);
      }

      const { data, error } = await query;
      if (error) {
        console.error('Supabase stories query error:', error.message);
        return { data: [], error: 'Could not load community stories at this time.' };
      }

      let stories = (data || []) as Story[];

      // Respect contributor privacy if display_contributor_name is false
      stories = stories.map((story) => ({
        ...story,
        contributor_name:
          story.display_contributor_name === false ? 'Community Member' : story.contributor_name,
      }));

      // Filter by tradition (either tradition_slug or junction table)
      if (options?.traditionSlug) {
        const { data: junctionLinks } = await client
          .from('story_traditions')
          .select('story_id, traditions!inner(slug)')
          .eq('traditions.slug', options.traditionSlug);

        const linkedStoryIds = new Set((junctionLinks || []).map((l: { story_id: string }) => l.story_id));
        stories = stories.filter(
          (s) => s.tradition_slug === options.traditionSlug || linkedStoryIds.has(s.id)
        );
      }

      if (options?.categorySlug && options.categorySlug !== 'all') {
        stories = stories.filter(
          (s) => s.category?.slug === options.categorySlug || s.category_id === options.categorySlug
        );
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

      return { data: stories };
    } catch (err) {
      console.error('Unexpected error loading stories:', err);
      return { data: [], error: 'Could not load community stories at this time.' };
    }
  },

  async getStoryBySlug(slug: string, useServer = false): Promise<Story | null> {
    const client = getClient(useServer);
    if (!client) return null;

    try {
      const { data, error } = await client
        .from('stories')
        .select('*, category:categories(*), media:story_media(*)')
        .eq('slug', slug)
        .eq('published', true)
        .eq('archived', false)
        .single();

      if (error || !data) {
        return null;
      }

      // Fetch linked traditions via story_traditions junction
      const { data: traditionLinks } = await client
        .from('story_traditions')
        .select('traditions(*)')
        .eq('story_id', data.id);

      const linkedTraditions = (traditionLinks || [])
        .map((row: { traditions: Tradition | Tradition[] | null }) =>
          Array.isArray(row.traditions) ? row.traditions[0] : row.traditions
        )
        .filter(Boolean) as Tradition[];

      return {
        ...(data as Story),
        contributor_name:
          data.display_contributor_name === false ? 'Community Member' : data.contributor_name,
        linked_traditions: linkedTraditions,
      };
    } catch (err) {
      console.error('Error fetching story by slug:', err);
      return null;
    }
  },
};
