import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;
export type GalleryItem = CollectionEntry<'gallery'>;

export async function getBlogPosts(lang: string): Promise<BlogPost[]> {
  const posts = await getCollection('blog', (entry) => {
    return entry.slug.startsWith(`${lang}/`);
  });
  return posts.sort((a, b) => {
    const dateA = a.data.date?.getTime() ?? 0;
    const dateB = b.data.date?.getTime() ?? 0;
    return dateB - dateA;
  });
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getCollection('blog');
  return posts.find((post) => post.slug === slug);
}

export async function getProjects(lang: string): Promise<Project[]> {
  const projects = await getCollection('projects', (entry) => {
    return entry.data.lang === lang;
  });
  return projects.sort((a, b) => b.data.order - a.data.order);
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  return await getCollection('gallery');
}

export async function getBlogTags(lang: string): Promise<string[]> {
  const posts = await getBlogPosts(lang);
  const tags = new Set<string>();
  for (const post of posts) {
    post.data.tags?.forEach((tag) => tags.add(tag));
  }
  return Array.from(tags).sort();
}
