<?php
// Front controller for the static export on Cloudways (nginx + PHP; .htaccess is not read there).
// nginx serves real files (/_next/, /images/, /fonts/, robots.txt, sitemap.xml) itself and sends every other
// request here (try_files ... /index.php). This file does what src/middleware.ts does on a Node host:
// the redirects and 410s in REDIRECTS.md, https slash redirects, the RSS feed and the branded 404.
// Pages live in _pages/<route>/index.html (moved there by scripts/build-static.mjs) so nginx never finds a
// folder for a page URL and never makes its own http:// slash redirect.
// scripts/build-static.mjs sets the next line: false = preview (noindex), true = production.
const ALLOW_INDEX = false;

if (!function_exists("str_starts_with")) { function str_starts_with($h, $n) { return $n === "" || strpos($h, $n) === 0; } }
if (!function_exists("str_ends_with")) { function str_ends_with($h, $n) { return $n === "" || substr($h, -strlen($n)) === $n; } }

$host = $_SERVER['HTTP_HOST'] ?? 'richpaytek.com';
$base = 'https://' . $host;
$rawPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = rawurldecode($rawPath);
$query = $_SERVER['QUERY_STRING'] ?? '';
parse_str($query, $q);
$root = __DIR__;

// Only richpaytek.com may be indexed. Any other host that reaches this app (the phpstack-…cloudwaysapps.com
// address, a preview domain) is always noindex, even on the production build, so Google never sees a duplicate.
$bareHost = strtolower(preg_replace('/:\d+$/', '', $host));
$isLiveHost = in_array($bareHost, ['richpaytek.com', 'www.richpaytek.com'], true);
if (!ALLOW_INDEX || !$isLiveHost) header('X-Robots-Tag: noindex, nofollow');

function go(string $to, int $code = 301): void {
  global $base;
  header('Location: ' . (str_starts_with($to, 'http') ? $to : $base . $to), true, $code);
  header('Cache-Control: public, max-age=3600');
  exit;
}
function send(string $file, string $type, int $code = 200): void {
  http_response_code($code);
  header('Content-Type: ' . $type);
  header('Cache-Control: public, max-age=0, s-maxage=300, stale-while-revalidate=60');
  readfile($file);
  exit;
}
function notFound(): void {
  global $root;
  send($root . '/404.html', 'text/html; charset=utf-8', 404);
}

// www -> bare domain, one hop.
if (strcasecmp($host, 'www.richpaytek.com') === 0) go('https://richpaytek.com' . ($_SERVER['REQUEST_URI'] ?? '/'));

$norm = ($path !== '/' && str_ends_with($path, '/')) ? rtrim($path, '/') : $path;

// Old WordPress image URLs -> /images/<file>.
if (preg_match('#^/wp-content/uploads/2026/12/([^/]+)$#', $norm, $m)) {
  if (preg_match('/^hq-vn-(225x300|768x1024)\.webp$/', $m[1])) go('/images/hq-vn.webp');
  if (is_file($root . '/images/' . basename($m[1]))) go('/images/' . basename($m[1]));
  notFound();
}

// Author archives: 410 Gone.
if ($norm === '/author' || str_starts_with($norm, '/author/')) {
  http_response_code(410);
  header('Content-Type: text/plain; charset=utf-8');
  header('X-Robots-Tag: noindex');
  exit('Gone');
}

// WordPress query-string URLs on the homepage.
if ($norm === '/' && $query !== '') {
  if (($q['page_id'] ?? '') === '13') go('/');
  if (($q['p'] ?? '') === '66') go('/rich-pay-tek-tai-vo-oanh-tp-hcm/');
  if (($q['cat'] ?? '') === '1') go('/category/uncategorized/');
  if (isset($q['author']) || isset($q['s'])) go('/');
}

// Feeds.
if (in_array($norm, ['/comments/feed', '/rich-pay-tek-tai-vo-oanh-tp-hcm/feed', '/category/uncategorized/feed'], true)) go('/feed/');
if ($path === '/feed') go('/feed/');
if ($path === '/feed/') send($root . '/feed.xml', 'application/rss+xml; charset=utf-8');

// Old sitemaps, date archive, paged home, favicon.
if (preg_match('#^/wp-sitemap(-[a-z0-9-]+)?\.xml$#', $norm)) go('/sitemap.xml');
if (preg_match('#^/(2026/\d{2}|page/\d+)$#', $norm)) go('/');
if ($norm === '/favicon.ico') go('/images/favicon-192-150x150.png', 307);

// WordPress system paths and the moved page folder: plain 404.
if (preg_match('#^/(wp-json|wp-admin|wp-login\.php|xmlrpc\.php|_pages|404)(/|$)#', $path)) notFound();

// Pages.
$route = trim($norm, '/');
if ($route !== '' && !preg_match('#^[a-z0-9-]+(/[a-z0-9-]+)*$#', $route)) {
  // RSC payload for client-side navigation: /<route>/index.txt
  if (preg_match('#^(?:([a-z0-9-]+(?:/[a-z0-9-]+)*)/)?index\.txt$#', $route, $m)) {
    $dir = isset($m[1]) && $m[1] !== '' ? $m[1] . '/' : '';
    $txt = $root . '/_pages/' . $dir . 'index.txt';
    if (is_file($txt)) send($txt, 'text/x-component');
  }
  notFound();
}
$page = $root . '/_pages/' . ($route === '' ? '' : $route . '/') . 'index.html';
if (!is_file($page)) notFound();
if ($path !== '/' && !str_ends_with($path, '/')) go($rawPath . '/' . ($query !== '' ? '?' . $query : ''));
send($page, 'text/html; charset=utf-8');
