import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export const hasSanity = Boolean(projectId && projectId !== "your_project_id");

export const sanityClient = hasSanity
  ? createClient({ projectId: projectId!, dataset, apiVersion, useCdn: true })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;
export function urlFor(source: any) {
  if (!builder || !source) return { url: () => "" } as any;
  return builder.image(source);
}
