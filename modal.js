function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function openFakeNftModal(targetUser, gifts, onSend) {
  let selectedGift = gifts[0];

  const overlay = document.createElement("div");
  overlay.className = "fakenft-overlay";
  overlay.innerHTML = `
    <div class="fakenft-sheet" role="dialog" aria-modal="true">
      <div class="fakenft-sheet-header">
        <span>Отправить подарок • ${escapeHtml(targetUser?.name || "Пользователь")}</span>
        <button type="button" class="fakenft-close-btn" aria-label="Закрыть">✕</button>
      </div>

      <div class="fakenft-grid">
        ${gifts.map((gift, index) => `
          <button
            type="button"
            class="fakenft-card ${index === 0 ? "is-selected" : ""}"
            data-gift-id="${gift.id}"
            style="background: ${gift.backdrop}"
          >
            <span class="fakenft-edition">${escapeHtml(gift.edition)}</span>
            <span class="fakenft-icon">${gift.icon}</span>
            <span class="fakenft-title">${escapeHtml(gift.title)}</span>
            <span class="fakenft-rarity" style="background: ${gift.badgeColor}">${escapeHtml(gift.rarity)}</span>
          </button>
        `).join("")}
      </div>

      <input
        type="text"
        class="fakenft-input"
        placeholder="Номер или тираж (например, #003/100)"
        maxlength="32"
      />
      <input
        type="text"
        class="fakenft-input fakenft-note-input"
        placeholder="Сообщение к подарку (необязательно)"
        maxlength="140"
      />

      <button type="button" class="fakenft-submit-btn">Отправить подарок</button>
    </div>
  `;

  overlay.querySelectorAll(".fakenft-card").forEach((card) => {
    card.addEventListener("click", () => {
      overlay.querySelectorAll(".fakenft-card").forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      selectedGift = gifts.find((g) => g.id === card.dataset.giftId) || selectedGift;
    });
  });

  const close = () => overlay.remove();
  overlay.querySelector(".fakenft-close-btn").addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });

  overlay.querySelector(".fakenft-submit-btn").addEventListener("click", () => {
    const inputs = overlay.querySelectorAll(".fakenft-input");
    const customEdition = inputs[0]?.value.trim();
    const note = inputs[1]?.value.trim();

    const payload = {
      ...selectedGift,
      edition: customEdition || selectedGift.edition,
      note,
      recipient: targetUser || { id: "demo", name: "Пользователь" },
      timestamp: Date.now()
    };

    close();
    if (typeof onSend === "function") {
      onSend(payload);
    }
  });

  document.body.appendChild(overlay);
}

export function renderGiftBubble(payload) {
  const bubble = document.createElement("div");
  bubble.className = "fakenft-bubble fakenft-pop";
  bubble.style.background = payload.backdrop;
  bubble.innerHTML = `
    <div class="fakenft-bubble-top">
      <span>${escapeHtml(payload.rarity)}</span>
      <span>${escapeHtml(payload.edition)}</span>
    </div>
    <div class="fakenft-bubble-icon">${payload.icon}</div>
    <div class="fakenft-bubble-title">${escapeHtml(payload.title)}</div>
    <div class="fakenft-bubble-to">Подарок для ${escapeHtml(payload.recipient.name)}</div>
    ${payload.note ? `<div class="fakenft-bubble-note">«${escapeHtml(payload.note)}»</div>` : ""}
  `;
  return bubble;
}
