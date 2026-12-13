// ページ内リンクでスムーズにスクロールする処理
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// トップへ戻るボタンの処理
const backToTopButton = document.getElementById("backToTop");
if (backToTopButton) {
  backToTopButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// タブ切り替え処理（ふわっと表示）
function switchTab(tabId) {
  const sections = document.querySelectorAll("section");
  const targetSection = document.getElementById(tabId);

  // すべてのセクションから表示クラスを外して非表示に
  sections.forEach((section) => {
    section.classList.remove("active", "show");
    section.style.display = "none";
  });

  // 対象のセクションをblockにしてから少し遅らせてshowを付与
  if (targetSection) {
    targetSection.style.display = "block";
    targetSection.classList.add("active");
    setTimeout(() => {
      targetSection.classList.add("show");
    }, 50);
  }

  // ナビゲーションボタンの選択状態を更新
  document.querySelectorAll(".tab-nav button").forEach((button) => {
    button.classList.remove("active-tab");
    const onclickAttr = button.getAttribute("onclick") || "";
    if (onclickAttr.includes(`'${tabId}'`)) {
      button.classList.add("active-tab");
    }
  });
}

// 初期表示と作品ギャラリーの切り替え
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  sections.forEach((section, index) => {
    if (index === 0) {
      section.style.display = "block";
      section.classList.add("active", "show");
    } else {
      section.style.display = "none";
      section.classList.remove("active", "show");
    }
  });

  const firstButton = document.querySelector(".tab-nav button");
  if (firstButton) {
    firstButton.classList.add("active-tab");
  }

  const tabs = document.querySelectorAll(".gallery-tab");
  const panels = {
    illustration: document.getElementById("gallery-illustration"),
    animation: document.getElementById("gallery-animation"),
  };

  if (!tabs.length || !panels.illustration || !panels.animation) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.galleryTab;

      tabs.forEach((t) => {
        const isSelected = t === tab;
        t.classList.toggle("is-active", isSelected);
        t.setAttribute("aria-selected", String(isSelected));
      });

      Object.entries(panels).forEach(([key, panel]) => {
        const isMatch = key === target;
        panel.hidden = !isMatch;
        panel.classList.toggle("is-active", isMatch);

        if (!isMatch) {
          panel.querySelectorAll("video").forEach((video) => video.pause());
        } else {
          panel.style.animation = "none";
          void panel.offsetWidth;
          panel.style.animation = "";
        }
      });
    });
  });
});

// ページ表示時・別タブや別アプリから戻ったときにタイトルアニメーションを再生
(() => {
  const titleEl = document.querySelector(".single-letter-blur");
  if (!titleEl) return;

  let lastTrigger = 0;

  function playTitleAnimation() {
    const now = Date.now();
    // visibilitychange と pageshow が同時期に連続発火するのを防ぐ
    if (now - lastTrigger < 250) return;
    lastTrigger = now;

    titleEl.classList.remove("is-animating");
    // レイアウト再計算を挟んでアニメーションを確実にリセット・再始動
    void titleEl.offsetWidth;
    titleEl.classList.add("is-animating");
  }

  window.addEventListener("pageshow", playTitleAnimation);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      playTitleAnimation();
    }
  });
})();