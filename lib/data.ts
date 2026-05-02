import { sanityClient, hasSanity } from "./sanity";
import { mockProjects, mockPosts, mockServices } from "./mock-data";

export async function getProjects() {
  if (!hasSanity || !sanityClient) return mockProjects;
  try {
    const data = await sanityClient.fetch(`*[_type=="project"]|order(year desc){_id,title,"slug":slug.current,client,year,category,summary,cover}`);
    return data?.length ? data : mockProjects;
  } catch { return mockProjects; }
}
export async function getProject(slug: string) {
  if (!hasSanity || !sanityClient) return mockProjects.find(p => p.slug === slug);
  try {
    const data = await sanityClient.fetch(`*[_type=="project" && slug.current==$slug][0]{_id,title,"slug":slug.current,client,year,category,summary,body,cover}`, { slug });
    return data || mockProjects.find(p => p.slug === slug);
  } catch { return mockProjects.find(p => p.slug === slug); }
}
export async function getPosts() {
  if (!hasSanity || !sanityClient) return mockPosts;
  try {
    const data = await sanityClient.fetch(`*[_type=="post"]|order(publishedAt desc){_id,title,"slug":slug.current,excerpt,publishedAt,category,cover}`);
    return data?.length ? data : mockPosts;
  } catch { return mockPosts; }
}
export async function getPost(slug: string) {
  if (!hasSanity || !sanityClient) return mockPosts.find(p => p.slug === slug);
  try {
    const data = await sanityClient.fetch(`*[_type=="post" && slug.current==$slug][0]{_id,title,"slug":slug.current,excerpt,publishedAt,category,body,cover}`, { slug });
    return data || mockPosts.find(p => p.slug === slug);
  } catch { return mockPosts.find(p => p.slug === slug); }
}
export async function getServices() {
  if (!hasSanity || !sanityClient) return mockServices;
  try {
    const data = await sanityClient.fetch(`*[_type=="service"]|order(number asc){_id,title,number,summary,features}`);
    return data?.length ? data : mockServices;
  } catch { return mockServices; }
}
