const herenciaData = {
  events: [
    {
      date: "Fecha por confirmar",
      title: "Domingo de danzón poblano",
      place: "Puebla, Puebla",
      description: "Encuentro abierto para bailar, convivir y registrar nuevas fotografías para la memoria del proyecto.",
      type: "Encuentro"
    },
    {
      date: "Próximamente",
      title: "Taller de cadencia y pausa",
      place: "Sede por anunciar",
      description: "Sesión para nuevos bailadores con pasos base, escucha musical y práctica en pareja.",
      type: "Taller"
    },
    {
      date: "Archivo",
      title: "Programa especial de aniversario",
      place: "Salón Almendra",
      description: "Cartel recuperado como referencia visual para el archivo gráfico de Herencia Danzonera.",
      type: "Aniversario"
    }
  ],
  posts: [
    {
      id: "memoria-en-la-pista",
      type: "cronica",
      title: "Memoria en la pista: el danzón como encuentro",
      date: "Publicación base",
      image: "photos/Assets/Logo.png",
      excerpt: "Una primera crónica para abrir el archivo: música, elegancia, conversación y comunidad alrededor del baile.",
      tags: ["Crónica", "Comunidad"]
    },
    {
      id: "programa-aniversario",
      type: "evento",
      title: "Programa especial de aniversario",
      date: "Archivo visual",
      image: "photos/events/primer-aniversario.jpg",
      excerpt: "Una pieza gráfica para conservar el tono de cartel, radio y salón que acompaña al proyecto.",
      tags: ["Evento", "Cartel"]
    },
    {
      id: "primeros-pasos",
      type: "foto",
      title: "Primeros pasos para una galería danzonera",
      date: "Galería abierta",
      image: "photos/Assets/Logo.png",
      excerpt: "El sitio queda listo para sumar fotografías de presentaciones, salones, parejas y grupos invitados.",
      tags: ["Fotos", "Archivo"]
    },
    {
      id: "entrevista-bailadores",
      type: "video",
      title: "Voces de la comunidad danzonera",
      date: "Episodio piloto",
      image: "photos/events/primer-aniversario.jpg",
      excerpt: "Formato preparado para entrevistas, videos incrustados y transcripciones con marcas de tiempo.",
      tags: ["Video", "Entrevista"],
      episodeId: "voces-comunidad"
    }
  ],
  episodes: [
    {
      id: "voces-comunidad",
      title: "Voces de la comunidad danzonera",
      date: "Episodio piloto",
      youtubeId: "",
      image: "photos/events/primer-aniversario.jpg",
      summary: "Plantilla para publicar conversaciones, transmisiones o cápsulas de YouTube con contexto y transcripción.",
      tags: ["Entrevista", "YouTube", "Transcripción"],
      transcript: [
        {
          time: "00:00",
          seconds: 0,
          text: "Bienvenida al episodio y presentación del tema central."
        },
        {
          time: "01:15",
          seconds: 75,
          text: "Contexto del evento, sede, participantes y relevancia para la comunidad."
        },
        {
          time: "03:40",
          seconds: 220,
          text: "Conversación sobre música, pasos, etiqueta de salón y memoria familiar."
        },
        {
          time: "07:10",
          seconds: 430,
          text: "Cierre con invitación a próximos encuentros y materiales del archivo."
        }
      ]
    },
    {
      id: "cronica-aniversario",
      title: "Crónica visual del aniversario",
      date: "Archivo",
      youtubeId: "",
      image: "photos/events/primer-aniversario.jpg",
      summary: "Entrada preparada para convertir un programa especial en episodio con video, fotografías y notas.",
      tags: ["Aniversario", "Archivo"],
      transcript: [
        {
          time: "00:00",
          seconds: 0,
          text: "Introducción al cartel y al contexto del programa."
        },
        {
          time: "02:05",
          seconds: 125,
          text: "Mención de participantes, transmisión y sede del encuentro."
        },
        {
          time: "05:30",
          seconds: 330,
          text: "Comentario final sobre la importancia de conservar estos materiales."
        }
      ]
    }
  ]
};

(function initSite() {
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "";

  const asset = (path) => `${root}${path}`;
  const pageHref = (path) => `${root}${path}`;
  const byId = (id) => document.getElementById(id);

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  initNavigation();

  if (page === "home") {
    renderEvents(byId("homeEvents"), herenciaData.events);
    renderPosts(byId("homePosts"), herenciaData.posts.slice(0, 3));
    renderHomeEpisode();
  }

  if (page === "blog") {
    renderPosts(byId("blogGrid"), herenciaData.posts, true);
    renderEvents(byId("blogEvents"), herenciaData.events);
    renderEpisodes(byId("blogEpisodes"), herenciaData.episodes, true);
    initFilters();
    initModal();
  }

  if (page === "episode") {
    renderEpisodePage();
  }

  function initNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".nav-links");

    if (!toggle || !menu) {
      return;
    }

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderEvents(target, events) {
    if (!target) {
      return;
    }

    target.innerHTML = events.map((event) => `
      <article class="event-card">
        <div>
          <p class="event-date">${event.date}</p>
          <h3>${event.title}</h3>
          <p>${event.description}</p>
        </div>
        <p class="event-meta">${event.type} · ${event.place}</p>
      </article>
    `).join("");
  }

  function renderPosts(target, posts, includeEpisodeActions = false) {
    if (!target) {
      return;
    }

    target.innerHTML = posts.map((post) => {
      const action = post.episodeId && includeEpisodeActions
        ? `<button class="text-link open-video" type="button" data-episode="${post.episodeId}">Ver video</button>`
        : post.episodeId
          ? `<a class="post-link" href="${pageHref(`Pages/episodes.html?id=${post.episodeId}`)}">Ver episodio</a>`
          : `<a class="post-link" href="${pageHref("Blog.html")}#${post.id}">Leer nota</a>`;

      return `
        <article class="post-card" id="${post.id}" data-type="${post.type}">
          <img src="${asset(post.image)}" alt="${post.title}">
          <div class="post-content">
            <span class="post-type">${labelForType(post.type)}</span>
            <h3>${post.title}</h3>
            <p class="post-meta">${post.date}</p>
            <p>${post.excerpt}</p>
            <div class="tag-row">${post.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
            ${action}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderEpisodes(target, episodes, modalActions = false) {
    if (!target) {
      return;
    }

    target.innerHTML = episodes.map((episode) => `
      <article class="episode-card">
        <img src="${asset(episode.image)}" alt="${episode.title}">
        <div class="episode-content">
          <h3>${episode.title}</h3>
          <p class="episode-meta">${episode.date}</p>
          <p>${episode.summary}</p>
          <div class="tag-row">${episode.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          ${
            modalActions
              ? `<button class="text-link open-video" type="button" data-episode="${episode.id}">Vista rápida</button>`
              : `<a class="episode-link" href="episodes.html?id=${episode.id}">Abrir episodio</a>`
          }
        </div>
      </article>
    `).join("");
  }

  function renderHomeEpisode() {
    const target = byId("homeEpisode");
    const episode = herenciaData.episodes[0];

    if (!target || !episode) {
      return;
    }

    target.innerHTML = `
      ${videoMarkup(episode)}
      <div class="episode-content">
        <h3>${episode.title}</h3>
        <p>${episode.summary}</p>
        <a class="episode-link" href="${pageHref(`Pages/episodes.html?id=${episode.id}`)}">Ver transcripción</a>
      </div>
    `;
  }

  function renderEpisodePage() {
    const params = new URLSearchParams(window.location.search);
    const episodeId = params.get("id");
    const detail = byId("episodeDetail");
    const list = byId("episodeList");
    const episode = herenciaData.episodes.find((item) => item.id === episodeId);

    renderEpisodes(list, herenciaData.episodes);

    if (!detail) {
      return;
    }

    if (!episode) {
      detail.innerHTML = `
        <div class="empty-state">
          Selecciona un episodio del archivo para ver el video, la nota y la transcripción completa.
        </div>
      `;
      return;
    }

    document.title = `${episode.title} | Herencia Danzonera`;
    detail.innerHTML = `
      <div class="episode-layout">
        <article class="episode-copy">
          <p class="eyebrow">${episode.date}</p>
          <h2>${episode.title}</h2>
          <p>${episode.summary}</p>
          <div class="tag-row">${episode.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          ${videoMarkup(episode)}
        </article>
        ${transcriptMarkup(episode)}
      </div>
    `;
    initTranscriptLinks(episode);
  }

  function initFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const posts = document.querySelectorAll(".post-card[data-type]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        buttons.forEach((item) => item.classList.remove("is-active"));
        button.classList.add("is-active");

        posts.forEach((post) => {
          const visible = filter === "all" || post.dataset.type === filter;
          post.hidden = !visible;
        });
      });
    });
  }

  function initModal() {
    const modal = byId("videoModal");
    const content = byId("modalContent");

    if (!modal || !content) {
      return;
    }

    document.addEventListener("click", (event) => {
      const opener = event.target.closest(".open-video");
      const closer = event.target.closest("[data-close-modal]");

      if (opener) {
        const episode = herenciaData.episodes.find((item) => item.id === opener.dataset.episode);
        if (!episode) {
          return;
        }

        content.innerHTML = `
          <div class="modal-body">
            <h2 id="modalTitle">${episode.title}</h2>
            <p>${episode.summary}</p>
            ${videoMarkup(episode)}
            ${transcriptMarkup(episode, true)}
            <a class="button button-primary" href="Pages/episodes.html?id=${episode.id}">Abrir página completa</a>
          </div>
        `;
        content.dataset.youtubeId = episode.youtubeId || "";
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
      }

      const transcriptStart = event.target.closest("#videoModal [data-start]");
      if (transcriptStart) {
        const id = content.dataset.youtubeId;
        const iframe = content.querySelector("iframe");

        if (iframe && isValidYoutubeId(id)) {
          iframe.src = youtubeUrl(id, transcriptStart.dataset.start);
        }
      }

      if (closer) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      content.innerHTML = "";
      delete content.dataset.youtubeId;
    }
  }

  function initTranscriptLinks(episode) {
    document.querySelectorAll("[data-start]").forEach((button) => {
      button.addEventListener("click", () => {
        if (!isValidYoutubeId(episode.youtubeId)) {
          return;
        }

        const iframe = document.querySelector(".episode-detail iframe");
        const start = button.dataset.start;
        iframe.src = youtubeUrl(episode.youtubeId, start);
      });
    });
  }

  function videoMarkup(episode) {
    if (!isValidYoutubeId(episode.youtubeId)) {
      return `
        <div class="video-shell">
          <div class="video-fallback">
            <p><strong>Video listo para vincular</strong>Agrega el ID de YouTube de este episodio en Scripts.js para activar el reproductor.</p>
          </div>
        </div>
      `;
    }

    return `
      <div class="video-shell">
        <iframe
          src="${youtubeUrl(episode.youtubeId)}"
          title="${episode.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      </div>
    `;
  }

  function transcriptMarkup(episode, compact = false) {
    const transcript = compact ? episode.transcript.slice(0, 3) : episode.transcript;

    return `
      <aside class="transcript">
        <h3>Transcripción</h3>
        <div class="transcript-list">
          ${transcript.map((item) => `
            <div class="transcript-item">
              <button type="button" data-start="${item.seconds}">${item.time}</button>
              <p>${item.text}</p>
            </div>
          `).join("")}
        </div>
      </aside>
    `;
  }

  function youtubeUrl(id, start = 0) {
    const params = new URLSearchParams({
      rel: "0",
      modestbranding: "1"
    });

    if (Number(start) > 0) {
      params.set("start", start);
    }

    return `https://www.youtube.com/embed/${id}?${params.toString()}`;
  }

  function isValidYoutubeId(id) {
    return /^[a-zA-Z0-9_-]{11}$/.test(id || "");
  }

  function labelForType(type) {
    const labels = {
      cronica: "Crónica",
      evento: "Evento",
      video: "Video",
      foto: "Foto"
    };

    return labels[type] || "Nota";
  }
})();
