(function () {
  "use strict";

  function one(selector) {
    return document.querySelector(selector);
  }

  function setText(selector, value) {
    var element = one(selector);
    if (element && value != null) element.textContent = String(value);
  }

  function setImage(selector, src, alt) {
    var image = one(selector);
    if (!image) return;
    if (src) image.setAttribute("src", src);
    if (alt != null) image.setAttribute("alt", String(alt));
  }

  function setLines(selector, lines) {
    var element = one(selector);
    if (!element || !Array.isArray(lines)) return;
    element.replaceChildren();
    lines.forEach(function (line) {
      var span = document.createElement("span");
      span.textContent = line;
      element.appendChild(span);
    });
  }

  function fillList(selector, items) {
    var list = one(selector);
    if (!list || !Array.isArray(items)) return;
    list.replaceChildren();
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
  }

  function renderPlans(plans) {
    var container = one(".plans");
    if (!container || !Array.isArray(plans)) return;
    container.replaceChildren();
    plans.forEach(function (plan, index) {
      var article = document.createElement("article");
      article.className = "plan " + (index % 2 ? "plan-b" : "plan-a");

      var plate = document.createElement("div");
      plate.className = "plate";
      plate.setAttribute("aria-hidden", "true");
      var plateText = document.createElement("span");
      plateText.textContent = plan.plate || String(index + 1);
      plate.appendChild(plateText);

      var kind = document.createElement("div");
      kind.className = "kind";
      kind.textContent = plan.kind || "";
      var heading = document.createElement("h3");
      heading.textContent = plan.title || "";
      var description = document.createElement("p");
      description.className = "desc";
      description.textContent = plan.description || "";
      var price = document.createElement("div");
      price.className = "price";
      var amount = document.createElement("strong");
      amount.textContent = plan.price || "";
      var period = document.createElement("span");
      period.className = "per";
      period.textContent = plan.period || "";
      price.append(amount, period);
      var features = document.createElement("ul");
      (plan.features || []).forEach(function (feature) {
        var item = document.createElement("li");
        item.textContent = feature;
        features.appendChild(item);
      });
      var button = document.createElement("button");
      button.className = "btn";
      button.type = "button";
      button.dataset.signup = plan.id || (index ? "full" : "general");
      button.textContent = plan.button || "";
      article.append(plate, kind, heading, description, price, features, button);
      container.appendChild(article);
    });
  }

  function renderComparison(programs) {
    var tbody = one(".compare tbody");
    if (!tbody || !Array.isArray(programs.comparison)) return;
    tbody.replaceChildren();
    programs.comparison.forEach(function (rowData) {
      var row = document.createElement("tr");
      [rowData.feature, rowData.general, rowData.full].forEach(function (value, index) {
        var cell = document.createElement(index ? "td" : "th");
        if (!index) cell.scope = "row";
        cell.textContent = value;
        row.appendChild(cell);
      });
      tbody.appendChild(row);
    });
  }

  function renderSteps(items) {
    var list = one(".steps ol");
    if (!list || !Array.isArray(items)) return;
    list.replaceChildren();
    items.forEach(function (item) {
      var li = document.createElement("li");
      var title = document.createElement("strong");
      var body = document.createElement("p");
      title.textContent = item.title || "";
      body.textContent = item.body || "";
      li.append(title, body);
      list.appendChild(li);
    });
  }

  function renderFaq(items) {
    var container = one(".faq-grid > div");
    if (!container || !Array.isArray(items)) return;
    container.replaceChildren();
    items.forEach(function (item) {
      var details = document.createElement("details");
      var summary = document.createElement("summary");
      var answer = document.createElement("p");
      summary.textContent = item.question || "";
      answer.textContent = item.answer || "";
      details.append(summary, answer);
      container.appendChild(details);
    });
  }

  function youtubeId(url) {
    try {
      var parsed = new URL(url);
      if (parsed.hostname === "youtu.be") return parsed.pathname.slice(1).split("/")[0];
      if (parsed.hostname === "youtube.com" || parsed.hostname.endsWith(".youtube.com")) {
        if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
        var parts = parsed.pathname.split("/").filter(Boolean);
        if (parts[0] === "embed" || parts[0] === "shorts") return parts[1];
      }
    } catch (error) {
      console.error("Invalid YouTube URL:", url, error);
    }
    return "";
  }

  function instagramUrl(url) {
    try {
      var parsed = new URL(url);
      if (parsed.hostname !== "instagram.com" && !parsed.hostname.endsWith(".instagram.com")) return "";
      parsed.search = "";
      parsed.hash = "";
      return parsed.toString().replace(/\/?$/, "/");
    } catch (error) {
      console.error("Invalid Instagram URL:", url, error);
      return "";
    }
  }

  function renderMedia(media) {
    var section = one("#media");
    var grid = one("#media-grid");
    if (!section || !grid || !media) return;
    var items = Array.isArray(media.items) ? media.items : [];
    grid.replaceChildren();
    items.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "media-card";
      if (item.title) {
        var heading = document.createElement("h3");
        heading.textContent = item.title;
        card.appendChild(heading);
      }

      if (item.type === "youtube") {
        var id = youtubeId(item.url);
        if (id) {
          var iframe = document.createElement("iframe");
          iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id);
          iframe.title = item.title || "סרטון YouTube";
          iframe.loading = "lazy";
          iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
          iframe.allowFullscreen = true;
          card.appendChild(iframe);
        }
      } else {
        var url = instagramUrl(item.url);
        if (url) {
          var blockquote = document.createElement("blockquote");
          blockquote.className = "instagram-media";
          blockquote.dataset.instgrmPermalink = url;
          blockquote.dataset.instgrmVersion = "14";
          blockquote.style.margin = "0";
          var link = document.createElement("a");
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = "לצפייה באינסטגרם";
          blockquote.appendChild(link);
          card.appendChild(blockquote);
        }
      }

      if (card.children.length > 0) grid.appendChild(card);
    });
    section.hidden = grid.children.length === 0;

    if (grid.querySelector(".instagram-media")) {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      } else if (!document.querySelector('script[src="https://www.instagram.com/embed.js"]')) {
        var script = document.createElement("script");
        script.async = true;
        script.src = "https://www.instagram.com/embed.js";
        script.onload = function () {
          if (window.instgrm) window.instgrm.Embeds.process();
        };
        document.body.appendChild(script);
      }
    }
  }

  function applySiteContent(content) {
    if (!content || typeof content !== "object") return content;
    var site = content.site || {};
    var hero = content.hero || {};
    var about = content.about || {};
    var programs = content.programs || {};
    var clubs = content.clubs || {};
    var contact = content.contact || {};
    var settings = content.settings || {};

    document.title = site.title || document.title;
    var description = one('meta[name="description"]');
    if (description && site.description) description.content = site.description;
    setText(".brand-name", site.brandName);
    setText(".brand small", site.brandEnglish);
    document.querySelectorAll(".top nav a").forEach(function (link, index) {
      if (site.navigation && site.navigation[index]) link.textContent = site.navigation[index];
    });

    setLines(".hero h1", hero.titleLines);
    setText(".hero-sub", hero.subtitle);
    setText(".hero-actions .btn-wa", hero.primaryButton);
    setText(".hero-actions .btn-line", hero.secondaryButton);
    setText(".hero-club .prompt", hero.clubPrompt);
    setText(".hero-club a", hero.clubLinkText);
    setImage(".hero-photo > img", hero.image, hero.imageAlt);
    setText(".board .who", hero.boardName);
    setText(".board .club", hero.boardClub);
    setText(".board .kg", hero.boardWeight);
    setText(".board .verdict", hero.boardVerdict);

    fillList(".creds ul", content.credentials);
    document.querySelectorAll(".creds li").forEach(function (item) {
      var marker = document.createElement("i");
      marker.setAttribute("aria-hidden", "true");
      item.prepend(marker);
    });

    setText("#about h2", about.title);
    var aboutCopy = one("#about h2 + .about-copy");
    if (aboutCopy && Array.isArray(about.paragraphs)) {
      aboutCopy.replaceChildren();
      about.paragraphs.forEach(function (text) {
        var paragraph = document.createElement("p");
        paragraph.textContent = text;
        aboutCopy.appendChild(paragraph);
      });
    }
    setImage(".about-photo img", about.image, about.imageAlt);
    setText(".about-photo figcaption", about.imageCaption);
    fillList(".about .focus", about.focus);

    setText("#media h2", content.media && content.media.title);
    setText("#media .lede", content.media && content.media.intro);
    renderMedia(content.media);

    var free = content.freeAnalysis || {};
    setText("#free h2", free.title);
    setText("#free .lede", free.body);
    setText("#free-form [data-label]", free.button);
    setText("#free-form .err", free.error);
    setText("#free-form .hint", free.hint);
    setText(".howto strong", free.instructionsTitle);
    fillList(".howto ul", free.instructions);

    setLines(".programs .head h2", programs.titleLines);
    setText(".programs .head .lede", programs.intro);
    setText(".founders h3", programs.foundersTitle);
    setText(".founders p", programs.foundersBody);
    setText(".founders button", programs.foundersButton);
    renderPlans(programs.plans);
    document.querySelectorAll("#su-form .opt-card").forEach(function (card, index) {
      var plan = programs.plans && programs.plans[index];
      var title = card.querySelector("b");
      var price = card.querySelector("small");
      if (plan && title) title.textContent = plan.title || title.textContent;
      if (plan && price) price.textContent = [plan.price, plan.period].filter(Boolean).join(" ");
    });
    setText(".compare h3", programs.comparisonTitle);
    setText(".compare thead th:nth-child(2)", programs.comparisonGeneral);
    setText(".compare thead th:nth-child(3)", programs.comparisonFull);
    renderComparison(programs);
    setText(".compare .fine", programs.finePrint);

    var steps = content.steps || {};
    setText(".steps h2", steps.title);
    renderSteps(steps.items);

    setText("#clubs h2", clubs.title);
    setText("#clubs .lede", clubs.intro);
    fillList("#clubs .clubs-copy > ul", clubs.services);
    setText(".workshop h3", clubs.workshopTitle);
    setText(".workshop p", clubs.workshopBody);
    setText(".workshop .free-tag", clubs.workshopTag);
    setText("#club-form [data-label]", clubs.formButton);
    setImage(".clubs-photo img", clubs.image, clubs.imageAlt);

    setText("#faq h2", content.faq && content.faq.title);
    renderFaq(content.faq && content.faq.items);

    setLines("#contact h2", contact.titleLines);
    setText("#contact > .wrap > p", contact.body);
    setText("#contact [data-whatsapp-label]", contact.whatsappLabel);
    setText("#contact [data-phone]", settings.phoneDisplay);
    var contactWhatsapp = one("#contact .btn-wa");
    if (contactWhatsapp && settings.phone) {
      contactWhatsapp.href =
        "https://wa.me/" +
        encodeURIComponent(settings.phone) +
        "?text=" +
        encodeURIComponent("היי שגיב, הגעתי מהאתר ויש לי שאלה");
    }
    setText("#contact [data-instagram-label]", contact.instagramLabel);
    var instagram = one("#contact [data-instagram-link]");
    if (instagram && contact.instagramUrl) instagram.href = contact.instagramUrl;
    setText("footer span", contact.footer);
    var email = one("footer a");
    if (email && contact.email) {
      email.textContent = contact.email;
      email.href = "mailto:" + contact.email;
    }

    return content;
  }

  window.applySiteContent = applySiteContent;
  window.siteContentReady = fetch("content.json", { cache: "no-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load content.json (" + response.status + ")");
      return response.json();
    })
    .catch(function (error) {
      console.error("Site content did not load; the HTML fallback remains active.", error);
      return null;
    });
})();
