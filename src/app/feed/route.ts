import { POST } from "@/lib/post";
import { SITE_URL, abs } from "@/lib/site";

export const dynamic = "force-static";

// RSS kept at /feed/ like WordPress. One item: the only post on the live site.
export function GET() {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const date = new Date(POST.datePublished).toUTCString();
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>' +
    "<title>Rich Pay Tek</title>" +
    '<atom:link href="' + abs("/feed/") + '" rel="self" type="application/rss+xml" />' +
    "<link>" + SITE_URL + "/</link>" +
    "<description>Rich Payment Solutions</description>" +
    "<language>vi</language>" +
    "<lastBuildDate>" + date + "</lastBuildDate>" +
    "<item><title>" + esc(POST.title) + "</title><link>" + abs(POST.path) + "</link><guid isPermaLink=\"true\">" + abs(POST.path) + "</guid>" +
    "<pubDate>" + date + "</pubDate><description>" + esc(POST.description) + "</description></item>" +
    "</channel></rss>\n";
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
