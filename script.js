const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const initIcons = () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
};

const initRibbon = () => {
  const track = document.querySelector(".category-ribbon__track");
  if (!track) return;
  track.innerHTML += track.innerHTML;
};

const initNavigation = () => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  const header = document.querySelector("[data-header]");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    document.body.classList.remove("nav-open");
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    const icon = toggle.querySelector("svg");
    if (icon) icon.outerHTML = '<i data-lucide="menu"></i>';
    initIcons();
  };

  const openMenu = () => {
    document.body.classList.add("nav-open");
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    const icon = toggle.querySelector("svg, i");
    if (icon) icon.outerHTML = '<i data-lucide="x"></i>';
    initIcons();
  };

  toggle.addEventListener("click", () => {
    menu.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const setHeaderState = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
};

const initReveal = () => {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -40px 0px" },
  );

  items.forEach((item) => observer.observe(item));
};

const initCounters = () => {
  const counters = document.querySelectorAll("[data-count-to]");
  if (!counters.length) return;

  const formatValue = (value, decimals) => {
    const formatted = value.toFixed(decimals);
    return decimals > 0 ? formatted.replace(".", ",") : formatted;
  };

  const runCounter = (counter) => {
    if (counter.dataset.counted) return;
    counter.dataset.counted = "true";
    const target = Number(counter.dataset.countTo);
    const decimals = Number(counter.dataset.decimals || 0);
    counter.textContent = formatValue(target, decimals);

    if (prefersReducedMotion || !counter.animate) {
      return;
    }

    counter.animate(
      [
        { opacity: 0.35, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(runCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 },
  );

  counters.forEach((counter) => observer.observe(counter));
};

const initHeroSlider = () => {
  const images = [...document.querySelectorAll("[data-hero-image]")];
  const dots = [...document.querySelectorAll("[data-hero-dot]")];
  if (images.length < 2) return;

  let index = 0;
  let timer;

  const setHero = (next) => {
    index = (next + images.length) % images.length;
    images.forEach((image, imageIndex) => image.classList.toggle("is-active", imageIndex === index));
    dots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === index));
  };

  const start = () => {
    if (prefersReducedMotion) return;
    timer = window.setInterval(() => setHero(index + 1), 5200);
  };

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      window.clearInterval(timer);
      setHero(Number(dot.dataset.heroDot));
      start();
    });
  });

  start();
};

const catalogData = {
  lokale: {
    title: "Lokale varer",
    label: "Kortreist og lett å selge inn",
    image: "./assets/category-local.png",
    text:
      "Kortreiste råvarer og samarbeidspartnere som gjør menyen mer lokal, mer levende og enklere å selge inn til gjestene.",
    tags: ["Lokalt fokus", "Sesong", "Bedriftskunder"],
    products: [
      ["Lokale bær", "./assets/category-berries.jpg", "Friskt til dessert, buffet og butikk."],
      ["Egg", "./assets/category-local.png", "Fast basisvare til profesjonelle kjøkken."],
      ["Grønnsaker", "./assets/category-vegetables.jpg", "Kort vei fra jord til kjøkken."],
    ],
  },
  frukt: {
    title: "Frukt",
    label: "Fargerikt volum til hverdag og service",
    image: "./assets/category-fruit.jpg",
    text:
      "Frukt til fruktkurv, buffet, kantine, møtemat og dessert. Velg mellom hele varer, sesongvarer og ferdig kuttede løsninger.",
    tags: ["Ananas", "Avokado", "Banan", "Druer", "Epler"],
    products: [
      ["Ananas Sweet", "./assets/product-ananas.jpg", "Søt, synlig og klar for fat."],
      ["Avokado moden", "./assets/product-avokado.jpg", "Perfekt til salat, toast og prep."],
      ["Eple Gala", "./assets/product-eple.jpg", "Klassiker for daglig påfyll."],
    ],
  },
  gront: {
    title: "Grønnsaker",
    label: "Grønt som tåler tempo",
    image: "./assets/category-vegetables.jpg",
    text:
      "Hele, skivede og ferdig kuttede grønnsaker for kjøkken som trenger raske, stabile og pene råvarer gjennom dagen.",
    tags: ["Agurk", "Asparges", "Brokkoli", "Kuttet grønt"],
    products: [
      ["Agurk", "./assets/product-agurk.jpg", "Hel, skivet eller ternet."],
      ["Asparges grønn", "./assets/product-asparges.jpg", "Elegant sesongpreg."],
      ["Brokkoli", "./assets/product-brokkoli.jpg", "Stabil base til varme retter."],
    ],
  },
  salat: {
    title: "Salat",
    label: "Sprøtt, grønt og klart for salatbaren",
    image: "./assets/category-salad.jpg",
    text:
      "Salater for kantine, restaurant og buffet: crispy, hjertesalat, isberg, mixsalater og ferdig kuttede løsninger.",
    tags: ["Crispy", "Hjertesalat", "Isberg", "Mix"],
    products: [
      ["Salat Crispy", "./assets/product-salat.jpg", "Sprø struktur og frisk farge."],
      ["Restaurantsalat", "./assets/category-salad.jpg", "Klar for større volum."],
      ["Mixsalat", "./assets/product-salat.jpg", "Enkelt å bygge pene tallerkener."],
    ],
  },
  potet: {
    title: "Potet",
    label: "Fra klassisk middag til effektiv prep",
    image: "./assets/category-potato.jpg",
    text:
      "Poteter til kjøkken som trenger trygg base: hele poteter, skrelt, sous vide, potetmos, fløtegratinert, pommes frites og søtpotet.",
    tags: ["Skrelt", "Sous vide", "Potetmos", "Pommes frites", "Søtpotet"],
    products: [
      ["Potet", "./assets/category-potato.jpg", "Solid basisvare for hverdag og service."],
      ["Fløtegratinert", "./assets/category-hotfood.jpg", "Klarere vei til varmmat."],
      ["Pommes frites", "./assets/category-frozen.jpg", "Rask servering med jevn kvalitet."],
    ],
  },
  bar: {
    title: "Bær",
    label: "Farge, friskhet og dessertenergi",
    image: "./assets/category-berries.jpg",
    text:
      "Bær i kurv og frys til dessert, bakeri, frokost, møtemat og sesongkampanjer.",
    tags: ["Jordbær", "Blåbær", "Bringebær", "Rips", "Tyttebær"],
    products: [
      ["Jordbær", "./assets/product-jordbaer.jpg", "Sesongfølelse på ett sekund."],
      ["Blåbær", "./assets/product-blaabaer.jpg", "Små smaksmarkører."],
      ["Bringebær", "./assets/product-bringebaer.jpg", "Farge som løfter tallerkenen."],
    ],
  },
  urter: {
    title: "Krydderurter",
    label: "Små detaljer som gjør maten dyrere å se på",
    image: "./assets/category-herbs.jpg",
    text:
      "Basilikum, dill, koriander, mynte, rosmarin, timian og flere urter som gir retter tydelig duft, farge og finish.",
    tags: ["Basilikum", "Dill", "Koriander", "Mynte", "Timian"],
    products: [
      ["Basilikum", "./assets/category-herbs.jpg", "Frisk grønn signatur."],
      ["Dill", "./assets/category-herbs.jpg", "Perfekt til fisk og salat."],
      ["Timian", "./assets/category-herbs.jpg", "Varme retter med mer dybde."],
    ],
  },
  spirer: {
    title: "Spirer og microurter",
    label: "Fine toppinger med restaurantfølelse",
    image: "./assets/category-sprouts.jpg",
    text:
      "Spirer og mikrourter gir høy visuell verdi på små flater, perfekt for restauranter, catering og salatdisk.",
    tags: ["Spirer", "Mikrogrønt", "Topping", "Finish"],
    products: [
      ["Spirer", "./assets/category-sprouts.jpg", "Frisk crunch på toppen."],
      ["Mikrogrønt", "./assets/category-sprouts.jpg", "Restaurantfinish på sekunder."],
      ["Karse", "./assets/category-herbs.jpg", "Klassisk grønt trykk."],
    ],
  },
  fisk: {
    title: "Fisk og skalldyr",
    label: "Sjømat til profesjonell servering",
    image: "./assets/category-fish.jpg",
    text:
      "Fisk, blåskjell, reker, scampi, kraft og frysevarer for kjøkken som trenger bredde i sjømatutvalget.",
    tags: ["Fisk", "Reker", "Scampi", "Blåskjell", "Kraft"],
    products: [
      ["Fisk", "./assets/category-fish.jpg", "Til varm og kald servering."],
      ["Reker", "./assets/category-fish.jpg", "Klassiker for buffet og retter."],
      ["Scampi", "./assets/category-fish.jpg", "Raskt, fleksibelt og populært."],
    ],
  },
  meieri: {
    title: "Ost og meieriprodukter",
    label: "Basisvarer kjøkkenet alltid trenger",
    image: "./assets/category-dairy.jpg",
    text:
      "Melk, fløte, rømme, smør, yoghurt, ost og juice samlet i samme grossistflyt som resten av råvarene.",
    tags: ["Ost", "Fløte", "Melk", "Smør", "Yoghurt"],
    products: [
      ["Ost", "./assets/category-dairy.jpg", "Til frokost, pizza og varmmat."],
      ["Fløte", "./assets/category-dairy.jpg", "Kjøkkenbase for saus og dessert."],
      ["Smør", "./assets/category-dairy.jpg", "Den stille helten i prep."],
    ],
  },
  asiatisk: {
    title: "Asiatisk mat",
    label: "Smaker som utvider menyen",
    image: "./assets/category-asian.png",
    text:
      "Hermetikk, ris, sauser, oljer, paste og øvrige varer for kjøkken som vil bygge asiatiske retter raskt.",
    tags: ["Ris", "Sauser", "Oljer", "Paste", "Hermetikk"],
    products: [
      ["Ris", "./assets/category-asian.png", "Stabil base for mange retter."],
      ["Sauser", "./assets/category-asian.png", "Mye smak uten lang prep."],
      ["Paste", "./assets/category-asian.png", "Dybde og fart i samme spann."],
    ],
  },
  varmmat: {
    title: "Varmmat",
    label: "Praktiske løsninger for travle kjøkken",
    image: "./assets/category-hotfood.jpg",
    text:
      "Varmmat og kjøkkenklare valg for kantiner, serveringssteder og andre som trenger effektiv produksjon.",
    tags: ["Klarere prep", "Service", "Volum", "Kantine"],
    products: [
      ["Varmmat", "./assets/category-hotfood.jpg", "Når kjøkkenet må levere raskt."],
      ["Sous vide", "./assets/category-potato.jpg", "Jevn kvalitet og mindre stress."],
      ["Fastfood", "./assets/category-meat.png", "Kjappe valg for høy trafikk."],
    ],
  },
};

const initCatalogShowcase = () => {
  const stage = document.querySelector("[data-category-stage]");
  if (!stage) return;

  const categoryButtons = [...document.querySelectorAll("[data-category]")];
  const title = document.querySelector("[data-category-title]");
  const text = document.querySelector("[data-category-text]");
  const image = document.querySelector("[data-category-image]");
  const label = document.querySelector("[data-category-label]");
  const tags = document.querySelector("[data-category-tags]");
  const products = document.querySelector("[data-category-products]");
  const next = document.querySelector("[data-next-category]");
  const scrollButton = document.querySelector("[data-scroll-catalog]");
  const keys = Object.keys(catalogData);
  let currentKey = "lokale";

  const productCategoryMap = {
    frukt: "frukt",
    gront: "gront",
    salat: "salat",
    bar: "bar",
  };

  const scrollToStage = () => {
    stage.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  };

  const renderMiniProducts = (items) => {
    products.innerHTML = items
      .map(
        ([name, src, description]) => `
          <article class="catalog-mini">
            <img src="${src}" alt="${name}" />
            <div>
              <b>${name}</b>
              <span>${description}</span>
            </div>
          </article>
        `,
      )
      .join("");
  };

  const renderCategory = (key, options = {}) => {
    const data = catalogData[key] || catalogData.lokale;
    const selectedProduct = options.product;
    currentKey = key;

    stage.classList.add("is-changing");
    window.setTimeout(() => stage.classList.remove("is-changing"), 220);

    const displayTitle = selectedProduct?.title || data.title;
    const displayText = selectedProduct
      ? `${selectedProduct.description} Denne varen ligger under ${data.title.toLowerCase()}, og kan bygges inn i samme bestillingsflyt som resten av sortimentet.`
      : data.text;

    title.textContent = displayTitle;
    text.textContent = displayText;
    image.src = selectedProduct?.image || data.image;
    image.alt = displayTitle;
    label.textContent = selectedProduct ? `Valgt vare: ${data.title}` : data.label;
    tags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");
    renderMiniProducts(data.products);

    categoryButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.category === key));
    initIcons();

    if (options.scroll) {
      scrollToStage();
    }
  };

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => renderCategory(button.dataset.category, { scroll: true }));
  });

  document.querySelector(".category-ribbon")?.addEventListener("click", (event) => {
    const target = event.target.closest("span");
    if (!target) return;

    const textValue = target.textContent.trim().toLowerCase();
    const ribbonMap = {
      "lokale varer": "lokale",
      frukt: "frukt",
      grønnsaker: "gront",
      salat: "salat",
      potet: "potet",
      bær: "bar",
      krydderurter: "urter",
      spirer: "spirer",
      "fisk og skalldyr": "fisk",
      egg: "lokale",
      "ost og meieri": "meieri",
      "asiatisk mat": "asiatisk",
      varmmat: "varmmat",
    };

    const key = ribbonMap[textValue];
    if (key) renderCategory(key, { scroll: true });
  });

  document.querySelectorAll("[data-product]").forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Vis ${card.querySelector("h4")?.textContent || "vare"} internt`);

    const openProduct = () => {
      const tagsValue = (card.dataset.tags || "").split(" ");
      const key = tagsValue.map((tag) => productCategoryMap[tag]).find(Boolean) || "lokale";
      renderCategory(key, {
        scroll: true,
        product: {
          title: card.querySelector("h4")?.textContent || catalogData[key].title,
          description: card.querySelector("p")?.textContent || catalogData[key].text,
          image: card.querySelector("img")?.getAttribute("src") || catalogData[key].image,
        },
      });
    };

    card.addEventListener("click", openProduct);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProduct();
      }
    });
  });

  next?.addEventListener("click", () => {
    const nextIndex = (keys.indexOf(currentKey) + 1) % keys.length;
    renderCategory(keys[nextIndex], { scroll: true });
  });

  scrollButton?.addEventListener("click", scrollToStage);
  renderCategory(currentKey);
};

const initProductFilters = () => {
  const chips = [...document.querySelectorAll("[data-filter]")];
  const search = document.querySelector("[data-product-search]");
  const products = [...document.querySelectorAll("[data-product]")];
  const emptyState = document.querySelector("[data-empty-state]");
  if (!products.length) return;

  let currentFilter = "all";

  const applyFilters = () => {
    const query = (search?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    products.forEach((product) => {
      const tags = product.dataset.tags || "";
      const name = product.dataset.name || "";
      const matchesFilter = currentFilter === "all" || tags.includes(currentFilter);
      const matchesSearch = !query || name.includes(query);
      const shouldShow = matchesFilter && matchesSearch;

      product.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      currentFilter = chip.dataset.filter || "all";
      chips.forEach((item) => item.classList.toggle("is-active", item === chip));
      applyFilters();
    });
  });

  search?.addEventListener("input", applyFilters);
  applyFilters();
};

const initLeadForm = () => {
  const form = document.querySelector("[data-lead-form]");
  const status = document.querySelector("[data-form-status]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const company = String(data.get("company") || "").trim();
    const org = String(data.get("org") || "").replace(/\D/g, "");
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (org.length !== 9) {
      status.textContent = "Organisasjonsnummer må ha 9 sifre.";
      form.querySelector('[name="org"]')?.focus();
      return;
    }

    const subject = `Ny kundeforespørsel fra ${company}`;
    const body = [
      `Firmanavn: ${company}`,
      `Organisasjonsnummer: ${org}`,
      `E-post: ${email}`,
      `Telefon: ${phone || "Ikke oppgitt"}`,
      "",
      "Behov:",
      message || "Ikke oppgitt",
    ].join("\n");

    status.textContent = "Åpner e-postprogram med ferdig utfylt forespørsel.";
    window.location.href = `mailto:bestilling@lunde-gaard.no?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
};

const initOpenStatus = () => {
  const badge = document.querySelector("[data-open-status]");
  if (!badge) return;

  const schedule = {
    1: { open: "07:30", close: "15:00" },
    2: { open: "07:30", close: "15:00" },
    3: { open: "07:30", close: "15:00" },
    4: { open: "07:30", close: "15:00" },
    5: { open: "07:30", close: "14:00" },
  };
  const dayNames = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];

  const toMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const findNextOpenDay = (day) => {
    for (let offset = 1; offset <= 7; offset += 1) {
      const candidate = (day + offset) % 7;
      if (schedule[candidate]) return candidate;
    }
    return 1;
  };

  const now = new Date();
  const day = now.getDay();
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const today = schedule[day];

  badge.classList.remove("is-open", "is-closed");

  if (today && minutesNow >= toMinutes(today.open) && minutesNow < toMinutes(today.close)) {
    badge.classList.add("is-open");
    badge.lastChild.textContent = ` Åpent nå til ${today.close}`;
    return;
  }

  badge.classList.add("is-closed");

  if (today && minutesNow < toMinutes(today.open)) {
    badge.lastChild.textContent = ` Åpner i dag ${today.open}`;
    return;
  }

  const nextDay = findNextOpenDay(day);
  badge.lastChild.textContent = ` Åpner ${dayNames[nextDay]} ${schedule[nextDay].open}`;
};

document.addEventListener("DOMContentLoaded", () => {
  initIcons();
  initRibbon();
  initNavigation();
  initReveal();
  initCounters();
  initHeroSlider();
  initCatalogShowcase();
  initProductFilters();
  initLeadForm();
  initOpenStatus();
});
