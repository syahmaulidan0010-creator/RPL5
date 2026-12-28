// File verifikasi Google Search Console harus dibalas langsung (tanpa redirect).
const VERIFY = "/google5b639a6cd9abc5b3.html";

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === VERIFY) {
      return new Response("google-site-verification: google5b639a6cd9abc5b3.html", {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
