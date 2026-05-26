const siteData = {
  // ============================================================
  // 🔧 只改这里！把占位文字替换成你的真实信息。
  // ============================================================
  name: "Your Name",
  initials: "YN",
  avatarUrl: "./assets/avatar-small.jpg",
  title: "你的定位 · 一句话介绍自己的核心能力",
  eyebrow: "Skill A · Skill B · Skill C",
  summary: [
    "一句话介绍你的背景",
    "一句话介绍你做过什么",
    "一句话介绍你的核心能力",
    "一句话介绍你现在在做什么",
  ],
  location: "你的城市 · 可远程办公",
  focus: "方向 A / 方向 B / 方向 C",
  availability: "开放实习、全职、项目合作",
  resumeUrl: "#",
  email: "your@email.com",
  about: [
    {
      type: "headline",
      text: "一句话概括你这个人",
    },
    {
      type: "group",
      lines: ["你的经历亮点 1", "你的经历亮点 2"],
    },
    {
      type: "group",
      lines: ["你的能力亮点 1", "你的能力亮点 2"],
    },
    {
      type: "group",
      lines: ["你现在关注什么", "你在做什么事"],
    },
    {
      type: "quote",
      lines: ["你的核心理念", "你的价值观"],
    },
    {
      type: "group",
      lines: ["你对未来的规划", "你希望达成的目标"],
    },
    {
      type: "closing",
      lines: ["这个网站的定位", "访客可以怎么用它"],
    },
  ],
  stats: [
    { value: "01", label: "你的第一个亮点" },
    { value: "100+", label: "你的第二个数据" },
    { value: "3年", label: "你的经验时间" },
    { value: "AI", label: "你的核心技能" },
  ],
  actions: [
    { label: "查看作品", href: "#work", icon: "briefcase", primary: true },
    { label: "联系我", href: "#contact", icon: "send" },
    { label: "下载简历", href: "#contact", icon: "file-down", type: "resume-contact" },
  ],
  experiences: [
    {
      date: "2024 - Now",
      role: "你的最新角色",
      company: "公司名或 Independent",
      description: "描述你在这个角色做了什么，取得了什么成果。",
      tags: ["Skill A", "Skill B", "Achievement"],
    },
    {
      date: "2023 - 2024",
      role: "你的上一个角色",
      company: "公司名",
      description: "描述你在这个角色做了什么。",
      tags: ["Skill C", "Skill D"],
    },
    {
      date: "2022 - 2023",
      role: "你的早期经历",
      company: "学校或公司",
      description: "描述你的早期积累。",
      tags: ["Growth", "Learning"],
    },
  ],
  works: [
    {
      category: "在线体验",
      title: "你的工具作品 1",
      description: "简短描述这个工具解决什么问题，用户怎么用它。",
      tags: ["Tool", "Web App", "No API"],
      url: "#",
    },
    {
      category: "在线体验",
      title: "你的工具作品 2",
      description: "简短描述另一个工具作品。",
      tags: ["AI", "Demo", "Interactive"],
      url: "#",
    },
    {
      category: "工具型作品",
      title: "你的项目作品 1",
      description: "描述一个完整项目，用了什么技术，解决了什么问题。",
      tags: ["React", "API", "MVP"],
      url: "#",
    },
    {
      category: "工具型作品",
      title: "你的项目作品 2",
      description: "描述另一个项目。",
      tags: ["Python", "Automation"],
      url: "#",
    },
    {
      category: "文章作品",
      title: "你的文章标题",
      description: "描述这篇文章的核心观点。",
      tags: ["Writing", "Method", "Tutorial"],
      url: "#",
    },
  ],
  contacts: [
    { label: "WeChat", value: "your_wechat_id", href: "#", emoji: "💬" },
    { label: "Telegram", value: "@your_tg", href: "https://t.me/your_tg", emoji: "✈️" },
    { label: "X", value: "@your_x", href: "https://x.com/your_x", emoji: "𝕏" },
    {
      label: "Email",
      emoji: "✉️",
      values: [
        { value: "your@email.com", href: "mailto:your@email.com" },
      ],
    },
  ],
  socials: [
    { label: "复制微信", type: "copy", value: "your_wechat_id", display: "💬" },
    {
      label: "复制邮箱",
      type: "email-menu",
      display: "✉️",
      values: ["your@email.com"],
    },
    { label: "复制 Telegram", type: "copy", value: "@your_tg", display: "✈️" },
    { label: "X", type: "link", href: "https://x.com/your_x", display: "𝕏" },
  ],
  footerNote: "Built with this template.",
};

// ============================================================
// 以下为渲染逻辑，一般不需要修改
// ============================================================

const iconMap = {
  briefcase: "□",
  send: "↗",
  "file-down": "↓",
  "arrow-up-right": "↗",
  phone: "☎",
};

const icon = (name) => `<span class="ui-symbol" aria-hidden="true">${iconMap[name] || "•"}</span>`;

const linkTarget = (href) => (href.startsWith("http") ? ' target="_blank" rel="noreferrer"' : "");

function renderActions() {
  const container = document.querySelector("#hero-actions");
  container.innerHTML = siteData.actions
    .map(
      (action) => `
        <a class="button ${action.primary ? "primary" : ""}" href="${action.href}"${action.type ? ` data-action-type="${action.type}"` : ""}${linkTarget(action.href)}>
          ${icon(action.icon)}
          <span>${action.label}</span>
        </a>
      `,
    )
    .join("");
}

function renderHeroSummary() {
  document.querySelector("#hero-summary").innerHTML = siteData.summary
    .map((line, index) => `<span class="hero-summary-line ${index === siteData.summary.length - 1 ? "is-key" : ""}">${line}</span>`)
    .join("");
}

function renderMeta() {
  const items = [
    ["Location", siteData.location],
    ["Focus", siteData.focus],
    ["Status", siteData.availability],
  ];

  document.querySelector("#profile-meta").innerHTML = items
    .map(
      ([label, value]) => `
        <div class="meta-item">
          <span class="meta-label">${label}</span>
          <span class="meta-value">${value}</span>
        </div>
      `,
    )
    .join("");
}

function renderStats() {
  document.querySelector("#stats-grid").innerHTML = siteData.stats
    .map(
      (stat) => `
        <div class="stat-card">
          <span class="stat-value">${stat.value}</span>
          <span class="stat-label">${stat.label}</span>
        </div>
      `,
    )
    .join("");
}

function renderAbout() {
  document.querySelector("#about-text").innerHTML = siteData.about
    .map((block) => {
      if (block.type === "headline") {
        return `<p class="about-story-title">${block.text}</p>`;
      }

      const lines = block.lines.map((line) => `<span>${line}</span>`).join("");
      return `<div class="about-story-block ${block.type ? `is-${block.type}` : ""}">${lines}</div>`;
    })
    .join("");
}

function renderTags(tags) {
  return `
    <div class="tag-list">
      ${tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
    </div>
  `;
}

function renderExperiences() {
  document.querySelector("#experience-list").innerHTML = siteData.experiences
    .map(
      (item) => `
        <article class="timeline-item">
          <span class="timeline-date">${item.date}</span>
          <div class="timeline-body">
            <h3>${item.role}</h3>
            <p class="meta-value">${item.company}</p>
            <p>${item.description}</p>
            ${renderTags(item.tags)}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderWorks() {
  const groups = [
    {
      kicker: "Interactive Tools",
      title: "在线体验工具",
      description: "可以直接点开使用的工具型作品，突出可体验、可验证和快速交付。",
      items: siteData.works.filter((work) => work.category === "在线体验"),
    },
    {
      kicker: "Writing & Method",
      title: "文章与方法沉淀",
      description: "用文章、Skill 和案例整理一线经验，不公开完整项目细节，只展示方法和判断。",
      items: siteData.works.filter((work) => work.category !== "在线体验"),
    },
  ];

  function renderWorkCards(items) {
    return items
      .map(
      (work, index) => `
        <article class="work-card" data-work-card data-work-index="${index}">
          <div>
            ${work.category ? `<span class="work-category">${work.category}</span>` : ""}
            <h3>${work.title}</h3>
            <p>${work.description}</p>
            ${renderTags(work.tags)}
          </div>
          <a class="work-link" href="${work.url}"${linkTarget(work.url)}>
            <span>查看详情</span>
            ${icon("arrow-up-right")}
          </a>
        </article>
      `,
    )
      .join("");
  }

  document.querySelector("#work-list").innerHTML = `
    <div class="work-columns">
      ${groups
        .map(
          (group, groupIndex) => `
            <section class="work-column" aria-labelledby="work-column-${groupIndex}">
              <div class="work-column-head">
                <p class="section-kicker">${group.kicker}</p>
                <h3 id="work-column-${groupIndex}">${group.title}</h3>
                <p>${group.description}</p>
              </div>
              <div class="work-carousel">
                <div class="work-rail" data-work-rail tabindex="0" aria-label="${group.title} 3D 环绕浏览">
                  ${renderWorkCards(group.items)}
                </div>
                <div class="work-controls" aria-label="${group.title}切换">
                  <button class="work-control" type="button" data-work-prev aria-label="上一个作品">‹</button>
                  <span class="work-progress" data-work-progress>1 / ${group.items.length}</span>
                  <button class="work-control" type="button" data-work-next aria-label="下一个作品">›</button>
                </div>
              </div>
            </section>
          `,
        )
        .join("")}
    </div>
  `;
}

function bindWorkCarousel() {
  document.querySelectorAll("[data-work-rail]").forEach((rail) => {
    const carousel = rail.closest(".work-carousel");
    const cards = [...rail.querySelectorAll("[data-work-card]")];
    const prevButton = carousel?.querySelector("[data-work-prev]");
    const nextButton = carousel?.querySelector("[data-work-next]");
    const progress = carousel?.querySelector("[data-work-progress]");
    let activeIndex = 0;

    if (!cards.length) return;

    function applyActiveState() {
      cards.forEach((card, index) => {
        const offset = getLoopOffset(index, activeIndex);
        card.classList.toggle("is-focus", offset === 0);
        card.classList.toggle("is-before", offset === -1);
        card.classList.toggle("is-after", offset === 1);
        card.classList.toggle("is-far", Math.abs(offset) > 1);
        card.style.zIndex = String(10 - Math.abs(offset));
        card.setAttribute("aria-hidden", String(Math.abs(offset) > 1));
      });

      if (progress) {
        progress.textContent = `${activeIndex + 1} / ${cards.length}`;
      }
    }

    function getLoopOffset(index, centerIndex) {
      const total = cards.length;
      if (total <= 1) return 0;

      let offset = index - centerIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      return offset;
    }

    function setActiveCard(index) {
      const nextIndex = (index + cards.length) % cards.length;
      activeIndex = nextIndex;
      applyActiveState();
    }

    prevButton?.addEventListener("click", () => setActiveCard(activeIndex - 1));
    nextButton?.addEventListener("click", () => setActiveCard(activeIndex + 1));
    cards.forEach((card, index) => {
      card.addEventListener("click", (event) => {
        if (index !== activeIndex) {
          event.preventDefault();
          setActiveCard(index);
        }
      });
    });
    rail.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveCard(activeIndex - 1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveCard(activeIndex + 1);
      }
    });
    applyActiveState();
  });
}

function renderContacts() {
  document.querySelector("#contact-methods").innerHTML = siteData.contacts
    .map((contact) => {
      const value = contact.values
        ? `
          <div class="contact-value-group">
            ${contact.values
              .map(
                (item) => `
                  <a class="contact-value" href="${item.href}"${linkTarget(item.href)}>${item.value}</a>
                `,
              )
              .join("")}
          </div>
        `
        : contact.href === "#"
          ? `<span class="contact-value">${contact.value}</span>`
          : `
            <a class="contact-value" href="${contact.href}"${linkTarget(contact.href)}>${contact.value}</a>
          `;

      return `
        <div class="contact-method">
          <span class="contact-emoji" aria-hidden="true">${contact.emoji}</span>
          <span class="contact-label">${contact.label}</span>
          ${value}
        </div>
      `;
    })
    .join("");
}

function renderSocials() {
  document.querySelector("#contact-links").innerHTML = siteData.socials
    .map((social) => {
      const content = social.display
        ? `<span class="icon-text" aria-hidden="true">${social.display}</span>`
        : icon(social.icon);

      if (social.type === "copy") {
        return `
          <button class="icon-link" type="button" data-copy="${social.value}" aria-label="${social.label}" title="${social.label}">
            ${content}
          </button>
        `;
      }

      if (social.type === "email-menu") {
        return `
          <div class="icon-popover">
            <button class="icon-link" type="button" data-email-toggle aria-expanded="false" aria-label="${social.label}" title="${social.label}">
              ${content}
            </button>
            <div class="email-menu" hidden>
              ${social.values
                .map(
                  (value) => `
                    <button class="email-copy" type="button" data-copy="${value}">
                      <span>${value}</span>
                      <small>复制</small>
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
        `;
      }

      return `
        <a class="icon-link" href="${social.href}" aria-label="${social.label}" title="${social.label}"${linkTarget(social.href)}>
          ${content}
        </a>
      `;
    })
    .join("");
}

async function copyToClipboard(value) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(value);
    } else {
      copyWithFallback(value);
    }
    showCopyToast(`已复制：${value}`);
  } catch (error) {
    try {
      copyWithFallback(value);
      showCopyToast(`已复制：${value}`);
    } catch (fallbackError) {
      showCopyToast("复制失败，请手动选择复制");
    }
  }
}

function copyWithFallback(value) {
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.left = "-9999px";
  document.body.append(field);
  field.select();
  document.execCommand("copy");
  field.remove();
}

function showCopyToast(message) {
  let toast = document.querySelector(".copy-toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "copy-toast";
    toast.setAttribute("role", "status");
    document.body.append(toast);
  }

  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showCopyToast.timer);
  showCopyToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
}

function closeEmailMenus() {
  document.querySelectorAll(".email-menu").forEach((menu) => {
    menu.hidden = true;
  });
  document.querySelectorAll("[data-email-toggle]").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
}

function bindContactActions() {
  document.querySelector("#contact-links").addEventListener("click", (event) => {
    const emailToggle = event.target.closest("[data-email-toggle]");
    const copyButton = event.target.closest("[data-copy]");

    if (emailToggle) {
      const menu = emailToggle.nextElementSibling;
      const willOpen = menu.hidden;
      closeEmailMenus();
      menu.hidden = !willOpen;
      emailToggle.setAttribute("aria-expanded", String(willOpen));
      event.stopPropagation();
      return;
    }

    if (copyButton) {
      copyToClipboard(copyButton.dataset.copy);
      closeEmailMenus();
      event.stopPropagation();
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".icon-popover")) {
      closeEmailMenus();
    }
  });
}

function getPublicSiteUrl() {
  const localHosts = ["127.0.0.1", "localhost", ""];
  if (localHosts.includes(window.location.hostname)) {
    return "http://localhost:8000/";
  }

  return `${window.location.origin}/`;
}

function openResumeDialog() {
  let dialog = document.querySelector(".resume-dialog");

  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.className = "resume-dialog";
    dialog.innerHTML = `
      <div class="resume-dialog-card">
        <p class="section-kicker">Resume</p>
        <h2>请联系作者获取简历</h2>
        <p>网站链接已复制。你可以通过社交媒体或邮箱联系我获取更多资料。</p>
        <button class="tool-button primary" type="button" data-resume-close>关闭</button>
      </div>
    `;
    document.body.append(dialog);

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog || event.target.closest("[data-resume-close]")) {
        if (typeof dialog.close === "function") {
          dialog.close();
        } else {
          dialog.removeAttribute("open");
        }
      }
    });
  }

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function bindResumeAction() {
  document.querySelector("#hero-actions").addEventListener("click", async (event) => {
    const resumeLink = event.target.closest('[data-action-type="resume-contact"]');
    if (!resumeLink) return;

    event.preventDefault();
    await copyToClipboard(getPublicSiteUrl());
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(openResumeDialog, 220);
  });
}

function renderSite() {
  document.title = `${siteData.name} | Personal Portfolio`;
  document.querySelector(".brand-text").textContent = siteData.name;
  document.querySelector(".avatar-fallback").textContent = siteData.initials;
  document.querySelector("#portrait-initials").textContent = siteData.initials;
  document.querySelector("#portrait-name").textContent = siteData.name;
  renderAvatar();
  document.querySelector("#hero-eyebrow").textContent = siteData.eyebrow;
  document.querySelector("#hero-title").textContent = siteData.title;
  renderHeroSummary();
  renderAbout();
  document.querySelector("#contact-text").textContent =
    "欢迎交流合作。正式沟通建议优先使用邮箱，快速消息可通过社交媒体。备注来意。";
  document.querySelector("#footer-name").textContent = `© ${new Date().getFullYear()} ${siteData.name}`;
  document.querySelector("#footer-note").textContent = siteData.footerNote;

  renderActions();
  bindResumeAction();
  renderMeta();
  renderStats();
  renderExperiences();
  renderWorks();
  bindWorkCarousel();
  renderContacts();
  renderSocials();
  bindContactActions();

}

function renderAvatar() {
  const brandMark = document.querySelector(".brand-mark");
  const portrait = document.querySelector(".portrait-visual");
  const images = [document.querySelector("#brand-avatar"), document.querySelector("#portrait-avatar")];

  images.forEach((image) => {
    image.hidden = true;
    image.addEventListener("load", () => {
      image.hidden = false;
      brandMark.classList.add("has-avatar");
      portrait.classList.add("has-avatar");
    });
    image.addEventListener("error", () => {
      image.hidden = true;
      brandMark.classList.remove("has-avatar");
      portrait.classList.remove("has-avatar");
    });
    image.src = siteData.avatarUrl;
  });
}

renderSite();
