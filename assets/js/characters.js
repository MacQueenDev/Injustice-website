// Renderização da grade de personagens (somente imagem de fundo + nome no hover) e modal completo
(function () {
  const characters = window.CHARACTERS_DATA || [];
  const gridEl = document.getElementById('charGrid');
  const modalEl = document.getElementById('modal');
  const modalContentEl = document.getElementById('modalContent');

  function renderGrid() {
    if (!gridEl) return;

    gridEl.innerHTML = characters
      .map(
        (c, index) => `
        <article
          id="card-${c.id}"
          class="char-card animate-fade-up delay-${(index % 4) + 1}"
          style="background-image: url('${c.img}');"
          role="button"
          tabindex="0"
          aria-label="${c.name}"
          data-char-id="${c.id}"
        >
          <div class="char-hover-name">
            <span>${c.name}</span>
          </div>
        </article>
      `
      )
      .join('');

    gridEl.querySelectorAll('.char-card').forEach((card) => {
      const id = card.getAttribute('data-char-id');
      card.addEventListener('click', () => openModal(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(id);
        }
      });
    });
  }

  function buildModalHTML(c) {
    const badgesHtml = c.badges
      .map((b, idx) => `<span class="badge${idx === 0 ? ' gold' : ''}">${b}</span>`)
      .join('');

    const unlockHtml = c.unlock.map((u) => `<span>${u}</span>`).join('');

    const abilitiesHtml = c.abilities
      .map(
        (ab) => `
        <div class="m-ability">
          <div class="m-ability-top">
            <span class="m-ability-name">${ab.name}</span>
            <span class="m-ability-class">${ab.type}</span>
          </div>
          <div class="m-ability-desc">${ab.desc}</div>
        </div>
      `
      )
      .join('');

    const passivePointsHtml = c.passive.points.map((pt) => `<li>${pt}</li>`).join('');

    const buildsHtml = c.gearStrategy.builds
      .map(
        (b) => `
        <div class="m-build">
          <h4>${b.title}</h4>
          <div class="m-build-gear">
            ${b.gears.map((g) => `<span>${g}</span>`).join('')}
          </div>
          <p>${b.desc}</p>
        </div>
      `
      )
      .join('');

    const supportRowsHtml = c.supportCards
      .map(
        (s) => `
        <tr>
          <td>${s.item}</td>
          <td>${s.type}</td>
          <td>${s.desc}</td>
          <td>${s.cost}</td>
        </tr>
      `
      )
      .join('');

    const goodWithHtml = c.interactions.goodWith.map((item) => `<li>${item}</li>`).join('');
    const goodAgainstHtml = c.interactions.goodAgainst.map((item) => `<li>${item}</li>`).join('');
    const counteredByHtml = c.interactions.counteredBy.map((item) => `<li>${item}</li>`).join('');
    const triviaHtml = c.trivia.map((t) => `<li>${t}</li>`).join('');

    return `
      <div class="modal-header">
        <button type="button" id="modalCloseBtn" class="modal-close" aria-label="Fechar detalhes">✕</button>
        <div class="modal-title-row">
          <div
            class="modal-portrait"
            style="background-image: url('${c.img}');"
            role="img"
            aria-label="${c.name}"
          ></div>
          <div>
            <h2 class="modal-title">${c.name}</h2>
            <div class="modal-sub">${c.subtitle}</div>
            <div class="modal-badges">${badgesHtml}</div>
          </div>
        </div>
      </div>

      <div class="modal-body">
        <section class="m-section">
          <h3>Resumo</h3>
          <p class="m-text">${c.summary}</p>
          <div class="m-stats">
            <div class="m-stat">
              <div class="m-stat-label">Raridade</div>
              <div class="m-stat-value" style="color: var(--gold-light)">${c.rarity}</div>
            </div>
            <div class="m-stat">
              <div class="m-stat-label">Preço</div>
              <div class="m-stat-value">${c.price}</div>
            </div>
            <div class="m-stat">
              <div class="m-stat-label">Dano Base</div>
              <div class="m-stat-value" style="color: var(--aqua)">${c.damage.toLocaleString('en-US')}</div>
            </div>
            <div class="m-stat">
              <div class="m-stat-label">Vida Base</div>
              <div class="m-stat-value" style="color: var(--accent-primary)">${c.health.toLocaleString('en-US')}</div>
            </div>
          </div>
        </section>

        <section class="m-section">
          <h3>Desbloqueio</h3>
          <div class="m-unlock">${unlockHtml}</div>
          <p class="m-text" style="margin-top: 0.75rem; font-size: 0.86rem;">${c.unlockNote}</p>
        </section>

        <section class="m-section">
          <h3>Passivo — ${c.passive.name}</h3>
          <p class="m-text">${c.passive.summary}</p>
          <ul class="m-list">${passivePointsHtml}</ul>
          ${c.passive.callout ? `<div class="m-callout"><strong>Dica:</strong> ${c.passive.callout}</div>` : ''}
        </section>

        <section class="m-section">
          <h3>Habilidades</h3>
          <div class="m-abilities">${abilitiesHtml}</div>
        </section>

        <section class="m-section">
          <h3>Ataques Básicos</h3>
          <table class="m-table">
            <thead>
              <tr>
                <th>Combo</th>
                <th>Padrão de Dano (% do atributo de dano)</th>
                <th>Total (c/ Combo Ender)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Light (Combo Ender)</td>
                <td>${c.basicAttacks.light.pattern}</td>
                <td>${c.basicAttacks.light.total}</td>
              </tr>
              <tr>
                <td>Heavy</td>
                <td>${c.basicAttacks.heavy.pattern}</td>
                <td>${c.basicAttacks.heavy.total}</td>
              </tr>
            </tbody>
          </table>
          <p class="m-text" style="margin-top: 0.6rem; font-size: 0.86rem;">${c.basicAttacks.note}</p>
        </section>

        <section class="m-section">
          <h3>Estratégia de Gear</h3>
          <p class="m-text">${c.gearStrategy.intro}</p>
          <div class="m-builds">${buildsHtml}</div>
        </section>

        <section class="m-section">
          <h3>Interações</h3>
          <div class="m-two-col">
            <div>
              <h4>Bom Combinado Com</h4>
              <ul class="m-list">${goodWithHtml}</ul>
            </div>
            <div>
              <h4>Bom Contra</h4>
              <ul class="m-list">${goodAgainstHtml}</ul>
            </div>
          </div>
          <div style="margin-top: 1rem;">
            <h4>Counters / Cuidados</h4>
            <ul class="m-list">${counteredByHtml}</ul>
          </div>
        </section>

        <section class="m-section">
          <h3>Support Cards e Gear</h3>
          <table class="m-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Tipo</th>
                <th>Descrição</th>
                <th>Custo</th>
              </tr>
            </thead>
            <tbody>${supportRowsHtml}</tbody>
          </table>
        </section>

        <section class="m-section">
          <h3>Curiosidades</h3>
          <ul class="m-list">${triviaHtml}</ul>
        </section>
      </div>
    `;
  }

  function openModal(id) {
    const c = characters.find((item) => item.id === id);
    if (!c || !modalEl || !modalContentEl) return;

    modalContentEl.innerHTML = buildModalHTML(c);
    modalContentEl.classList.remove('modal-enter');
    void modalContentEl.offsetWidth;
    modalContentEl.classList.add('modal-enter');

    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('modalCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
      closeBtn.focus();
    }
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl && modalEl.classList.contains('open')) {
      closeModal();
    }
  });

  renderGrid();
})();
