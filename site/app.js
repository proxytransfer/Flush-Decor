(() => {
  const cfg = window.FLUSHDECOR_CONFIG || {};
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-header nav");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));

  const params = new URLSearchParams(location.search);
  const requestedProduct = params.get("produto");
  const select = document.querySelector("#product-select");
  const slugByName = {
    "Cadeira São Paulo": "sao-paulo",
    "Cadeira Nordeste": "nordeste",
    "Quero conhecer a coleção": "colecao"
  };
  if (select && requestedProduct) {
    select.value = requestedProduct === "sao-paulo" ? "Cadeira São Paulo" :
      requestedProduct === "nordeste" ? "Cadeira Nordeste" : "";
    document.querySelector("#orcamento")?.scrollIntoView({ behavior: "smooth" });
  }
  document.querySelectorAll(".quote-product").forEach(button => {
    button.addEventListener("click", () => {
      if (select) select.value = button.dataset.product || "";
      document.querySelector("#orcamento")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const apiReady = () => Boolean(cfg.supabaseUrl && cfg.supabasePublishableKey);
  const apiHeaders = () => ({
    apikey: cfg.supabasePublishableKey,
    Authorization: "Bearer " + cfg.supabasePublishableKey
  });

  async function loadProducts() {
    if (!apiReady()) return;
    try {
      const url = cfg.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" +
        (cfg.productsTable || "products") +
        "?select=slug,name,short_description,description,dimensions,materials,specifications,hero_image_url,technical_image_url&status=eq.published&order=sort_order.asc";
      const response = await fetch(url, { headers: apiHeaders() });
      if (!response.ok) throw new Error("Catalogue API HTTP " + response.status);
      const products = await response.json();
      products.forEach(product => {
        const card = document.querySelector('[data-product-card="' + product.slug + '"]');
        const detail = document.querySelector('[data-product-detail="' + product.slug + '"]');
        if (card) {
          const title = card.querySelector("h3");
          const description = card.querySelector(".product-desc");
          if (title) title.textContent = product.name;
          if (description) description.textContent = product.short_description;
          const image = product.hero_image_url;
          if (image) applyProductImage(card.querySelector(".product-visual"), image, product.name);
        }
        if (detail) {
          const title = detail.querySelector(".sales-copy h2");
          const description = detail.querySelector(".sales-description");
          if (title) title.textContent = product.name;
          if (description) description.textContent = product.description;
          if (product.hero_image_url) applyProductImage(detail.querySelector(".sales-visual"), product.hero_image_url, product.name);
          const technical = detail.querySelector(".technical-image");
          if (technical && product.technical_image_url) {
            technical.src = product.technical_image_url;
            technical.hidden = false;
          }
          const specList = detail.querySelector(".spec-list");
          if (specList && product.dimensions) {
            const labels = { width_cm: "Largura total", height_cm: "Altura total", depth_cm: "Profundidade total", seat_height_cm: "Altura do assento", seat_useful_width_cm: "Largura útil do assento", seat_useful_depth_cm: "Profundidade útil do assento", arm_height_cm: "Altura do braço", base_width_cm: "Largura da base" };
            Object.entries(labels).forEach(([key, label]) => {
              if (product.dimensions[key] == null) return;
              const row = [...specList.querySelectorAll("div")].find(item => item.querySelector("dt")?.textContent.trim().toLowerCase() === label.toLowerCase());
              if (row) row.querySelector("dd").textContent = product.dimensions[key] + " cm";
            });
          }
        }
      });
    } catch (error) {
      console.warn("FlushDecor catalogue remains on its published static fallback:", error);
    }
  }

  function applyProductImage(container, src, alt) {
    if (!container || !src) return;
    let image = container.querySelector(".official-product-image");
    if (!image) {
      image = document.createElement("img");
      image.className = "official-product-image";
      image.loading = "lazy";
      container.prepend(image);
    }
    image.src = src;
    image.alt = alt + " — imagem oficial";
    container.classList.add("has-official-image");
    container.querySelectorAll(".arrow-chair,.crescent,.art-chair").forEach(el => el.hidden = true);
    const label = container.querySelector(".visual-label");
    if (label) label.textContent = "IMAGEM OFICIAL · " + alt.toUpperCase();
  }

  const form = document.querySelector("#quote-form");
  if (form) form.addEventListener("submit", async event => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    const data = Object.fromEntries(new FormData(form).entries());
    const button = form.querySelector('button[type="submit"]');

    // Honeypot: silently discard automated submissions.
    if (data.company_website) {
      status.textContent = "Solicitação recebida.";
      form.reset();
      return;
    }
    if (!apiReady()) {
      status.textContent = "Recebimento online ainda não ativado: o banco dedicado FlushDecor precisa ser conectado. Nenhum dado foi enviado.";
      return;
    }
    const productSlug = slugByName[data.product];
    if (!productSlug) {
      status.textContent = "Selecione uma peça ou a opção de conhecer a coleção.";
      return;
    }
    const payload = {
      name: String(data.name || "").trim(),
      email: String(data.email || "").trim().toLowerCase(),
      phone: String(data.phone || "").trim() || null,
      product_slug: productSlug,
      message: String(data.message || "").trim() || null,
      source: "website",
      request_token: crypto.randomUUID()
    };
    if (payload.name.length < 2 || payload.email.length > 254 || (payload.message && payload.message.length > 2000)) {
      status.textContent = "Confira os dados informados e tente novamente.";
      return;
    }

    button.disabled = true;
    button.textContent = "Enviando…";
    status.textContent = "";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const endpoint = cfg.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" + (cfg.leadsTable || "sales_leads");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          ...apiHeaders(),
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error("Lead API HTTP " + response.status + ": " + detail.slice(0, 300));
      }
      status.textContent = "Solicitação registrada com sucesso. A equipe FlushDecor poderá entrar em contato pelos dados informados.";
      form.reset();
    } catch (error) {
      console.error("FlushDecor lead submission failed:", error);
      status.textContent = error.name === "AbortError"
        ? "O envio excedeu o tempo limite. Verifique sua conexão e tente novamente."
        : "Não foi possível registrar sua solicitação agora. Tente novamente mais tarde.";
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      button.textContent = "Enviar solicitação ↗";
    }
  });

  loadProducts();
})();