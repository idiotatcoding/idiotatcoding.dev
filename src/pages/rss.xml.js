import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const entries = await getCollection("writing", ({ data }) => !data.draft);
  const sortedEntries = entries.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  return rss({
    title: "IDIOT AT CODING — Writing",
    description: "Notes, experiments, and things learned along the way.",
    site: context.site,
    items: sortedEntries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: `/blog/${entry.id}/`,
    })),
  });
}
