// File verifikasi Google Search Console harus dibalas langsung (tanpa redirect).
const VERIFY = "/google5b639a6cd9abc5b3.html";

// Halaman yang didaftarkan ke Google. Halaman biodata siswa sengaja tidak dimasukkan.
const PAGES = ["/", "/index-piket", "/index-pelajaran", "/figma/", "/technology-lab/"];

export default {
  fetch(request, env) {
    const { pathname, origin } = new URL(request.url);

    // Alamat di sitemap dan robots.txt mengikuti domain yang sedang dibuka.
    if (pathname === "/sitemap.xml") {
      const urls = PAGES.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
      return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        { headers: { "content-type": "application/xml; charset=utf-8" } },
      );
    }
    if (pathname === "/robots.txt") {
      return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`, {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    if (pathname === VERIFY) {
      return new Response("google-site-verification: google5b639a6cd9abc5b3.html", {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
