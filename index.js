import { FAKE_NFT_GIFTS } from "./gifts.data.js";
import { openFakeNftModal, renderGiftBubble } from "./modal.js";

/**
 * Подключает пункт "Отправить подарок" в выпадающее меню профиля по кнопке "⋮".
 * @param {HTMLElement} menuElement - DOM-элемент открытого меню профиля
 * @param {{ id: string, name: string }} targetUser - данные пользователя из профиля
 * @param {(bubbleEl: HTMLElement, payload: object) => void} onGiftSent - коллбэк вставки в чат/экран
 */
export function mountProfileGiftAction(menuElement, targetUser, onGiftSent) {
  if (!menuElement || menuElement.querySelector('[data-action="fakenft-send"]')) {
    return;
  }

  const item = document.createElement("button");
  item.type = "button";
  item.dataset.action = "fakenft-send";
  item.className = "tg-dropdown-item fakenft-menu-item";
  item.innerHTML = `
    <span class="fakenft-menu-icon">🎁</span>
    <span class="fakenft-menu-text">Отправить подарок</span>
  `;

  item.addEventListener("click", (e) => {
    e.stopPropagation();
    menuElement.classList.remove("open");

    openFakeNftModal(targetUser, FAKE_NFT_GIFTS, (payload) => {
      const bubble = renderGiftBubble(payload);
      if (typeof onGiftSent === "function") {
        onGiftSent(bubble, payload);
      }
    });
  });

  menuElement.appendChild(item);
}
