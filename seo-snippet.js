// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.highregardtattoo.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.highregardtattoo.com/","title_tag":"Little Rock Tattoo & Body Piercing | High Regard Tattoo","meta_description":"Little Rock tattoo and body piercing studio offering custom tattoos, original tattoo designs, color tattoos and safe professional piercings 7 days a week."},{"page_url":"https://www.highregardtattoo.com/josh","title_tag":"Color Tattoos Arkansas Artist Josh | High Regard Tattoo","meta_description":"Arkansas color tattoos by Josh, an experienced tattoo artist in Little Rock creating custom tattoos, original tattoo designs and bright, bold body art."},{"page_url":"https://www.highregardtattoo.com/blackandgraygallery","title_tag":"Black and Grey Tattoos Gallery | High Regard Tattoo","meta_description":"View our Black and Grey Tattoos gallery in Little Rock. See original tattoo designs by experienced tattoo artists specializing in smooth shading and detail."},{"page_url":"https://www.highregardtattoo.com/abrielle-mendez","title_tag":"Custom Tattoos Little Rock AJAY | High Regard Tattoo","meta_description":"Custom tattoos in Little Rock by AJAY, specializing in gnarly blackwork, stylized designs and original tattoo art tailored to decorate your body."},{"page_url":"https://www.highregardtattoo.com/cloe-doyle-2","title_tag":"Custom Tattoos Little Rock Rico | High Regard Tattoo","meta_description":"Custom tattoos in Little Rock by Rico, offering bold lines, bright color tattoos and original tattoo designs tailored to fit your body."},{"page_url":"https://www.highregardtattoo.com/about-1","title_tag":"Custom Tattoos Little Rock Jessica | High Regard Tattoo","meta_description":"Custom tattoos in Little Rock by Jessica, featuring colorful, bubbly traditional styles and original tattoo designs with a feminine edge."},{"page_url":"https://www.highregardtattoo.com/adam","title_tag":"Body Piercing Little Rock & Tattoos | High Regard Tattoo","meta_description":"Body piercing in Little Rock plus tattoos by experienced artists. See piercing pics and learn about our safe, professional piercings and custom tattoo work."}],"keywords":["Little Rock Tattoo","Custom Tattoos Little Rock","Tattoo Artists Little Rock","Body Piercing Little Rock","Color Tattoos Arkansas","Black and Grey Tattoos","Original Tattoo Designs","Professional Piercings Little Rock","Tattoo Gallery Little Rock","Experienced Tattoo Artists"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  "@id": "https://www.highregardtattoo.com/#tattooparlor",
  "name": "High Regard Tattoo",
  "url": "https://www.highregardtattoo.com/",
  "description": "High Regard Tattoo is a Central Arkansas tattoo and piercing shop located in downtown Little Rock, Arkansas. We provide high-quality, original tattoos and professional body piercings from a team of talented artists. Open 7 days a week.",
  "image": [
    "https://static.wixstatic.com/media/39368b_28848d8b0c864ef888c9daa67bb0be47%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/39368b_28848d8b0c864ef888c9daa67bb0be47%7Emv2.png",
    "https://static.wixstatic.com/media/39368b_e3d34bf350634a28977cdc9fc017e935~mv2.jpg/v1/fill/w_720,h_269,al_c,lg_1,q_80,enc_avif,quality_auto/39368b_e3d34bf350634a28977cdc9fc017e935~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/39368b_28848d8b0c864ef888c9daa67bb0be47%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/39368b_28848d8b0c864ef888c9daa67bb0be47%7Emv2.png",
  "telephone": "+1-501-353-2977",
  "email": "sales@highregardtattoo.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "517 South Chester Street, Suite A",
    "addressLocality": "Little Rock",
    "addressRegion": "AR",
    "postalCode": "72201",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "",
    "longitude": ""
  },
  "areaServed": {
    "@type": "City",
    "name": "Little Rock, Arkansas"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "12:00",
      "closes": "20:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/highregardtattoo"
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Custom Tattoo Design and Application",
        "description": "Original, custom-designed tattoos including neo-traditional, realism, black and grey, bold color, and stylized pop culture pieces. Clients can bring their own design or describe an idea to have a unique tattoo created."
      },
      "availability": "https://schema.org/InStoreOnly"
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Body Piercing",
        "description": "Professional body piercing services using sterilized equipment, including ear, nose, lip, facial, navel, and multiple helix piercings, with top-of-the-line aftercare products available."
      },
      "availability": "https://schema.org/InStoreOnly"
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-501-353-2977",
    "contactType": "customer service",
    "areaServed": "US",
    "availableLanguage": "en"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
