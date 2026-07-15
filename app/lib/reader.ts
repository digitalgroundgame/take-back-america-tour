import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import yaml from 'js-yaml';

const CONTENT_ROOTS = {
  creators: path.join(process.cwd(), 'creators'),
  events: path.join(process.cwd(), 'events'),
};

type CollectionName = keyof typeof CONTENT_ROOTS;

export type Creator = {
  slug: string;
  entry: {
    photo: string | null;
    name: string;
    founder: boolean;
    biography: string | null;
    visible: boolean;
    instagram: string | null;
    bluesky: string | null;
    facebook: string | null;
    x: string | null;
    tiktok: string | null;
    youtube: string | null;
    discord: string | null;
    twitch: string | null;
    threads: string | null;
    website: string | null;
  };
};

export type Event = {
  slug: string;
  entry: {
    location: string;
    address: string;
    date: string;
    time: string;
    description: string | null;
    image: string | null;
  };
};

function getFilePaths(collection: CollectionName, extension: string): string[] {
  const fullPath = CONTENT_ROOTS[collection];
  if (!fs.existsSync(fullPath)) {
    return [];
  }
  const files = fs.readdirSync(fullPath);
  return files
    .filter((file) => file.endsWith(extension))
    .map((file) => path.join(fullPath, file));
}

function parseCreatorFile(filePath: string): Creator | null {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContent, { engines: { yaml: (s: string) => yaml.load(s) as object } });
    const slug = path.basename(filePath, path.extname(filePath));

    return {
      slug,
      entry: {
        photo: data.photo || null,
        name: data.name || '',
        founder: data.founder === true,
        biography: data.biography || null,
        visible: data.visible !== false, // Default to true
        instagram: data.instagram || null,
        bluesky: data.bluesky || null,
        facebook: data.facebook || null,
        x: data.x || null,
        tiktok: data.tiktok || null,
        youtube: data.youtube || null,
        discord: data.discord || null,
        twitch: data.twitch || null,
        threads: data.threads || null,
        website: data.website || null,
      },
    };
  } catch (error) {
    console.error(`Error parsing creator file ${filePath}:`, error);
    return null;
  }
}

function parseEventFile(filePath: string): Event | null {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContent, { engines: { yaml: (s: string) => yaml.load(s) as object } });
    const slug = path.basename(filePath, path.extname(filePath));

    // Convert date to string if it's a Date object (js-yaml parses ISO dates)
    const dateValue = data.date;
    let dateStr = '';
    if (typeof dateValue === 'string') {
      dateStr = dateValue;
    } else if (dateValue instanceof Date) {
      dateStr = dateValue.toISOString().split('T')[0];
    }

    return {
      slug,
      entry: {
        location: data.location || '',
        address: data.address || '',
        date: dateStr,
        time: data.time || '',
        description: data.description || null,
        image: data.image || null,
      },
    };
  } catch (error) {
    console.error(`Error parsing event file ${filePath}:`, error);
    return null;
  }
}

export const reader = {
  collections: {
    creators: {
      all: async (): Promise<Creator[]> => {
        const filePaths = getFilePaths('creators', '.md');
        const creators = filePaths
          .map(parseCreatorFile)
          .filter((c): c is Creator => c !== null);
        return creators;
      },
      read: async (slug: string): Promise<Creator | null> => {
        const filePath = path.join(CONTENT_ROOTS.creators, `${slug}.md`);
        if (!fs.existsSync(filePath)) {
          return null;
        }
        return parseCreatorFile(filePath);
      },
    },
    events: {
      all: async (): Promise<Event[]> => {
        const filePaths = getFilePaths('events', '.md');
        const events = filePaths
          .map(parseEventFile)
          .filter((e): e is Event => e !== null);
        return events;
      },
      read: async (slug: string): Promise<Event | null> => {
        const filePath = path.join(CONTENT_ROOTS.events, `${slug}.md`);
        if (!fs.existsSync(filePath)) {
          return null;
        }
        return parseEventFile(filePath);
      },
    },
  },
};
