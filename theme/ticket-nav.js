document.addEventListener("DOMContentLoaded", () => {
    const tickets = document.querySelectorAll("#mdbook-sidebar ol.chapter > li.chapter-item");

    for (const [index, ticket] of Array.from(tickets).entries()) {
        const row = ticket.querySelector(".chapter-link-wrapper");
        const link = row.querySelector("a[href]");
        const currentSections = ticket.querySelector(".on-this-page");
        const sections = currentSections ?? document.createElement("div");
        const toggle = document.createElement("button");
        const chevron = document.createElement("span");

        sections.id = `ticket-sections-${index + 1}`;
        sections.className = "on-this-page";
        sections.hidden = !currentSections;
        if (!currentSections) {
            row.after(sections);
        }

        toggle.type = "button";
        toggle.className = "chapter-fold-toggle ticket-toggle";
        toggle.setAttribute("aria-label", `Темы билета ${index + 1}`);
        toggle.setAttribute("aria-controls", sections.id);
        toggle.setAttribute("aria-expanded", String(!sections.hidden));
        chevron.setAttribute("aria-hidden", "true");
        chevron.textContent = "❯";
        toggle.append(chevron);
        row.append(toggle);

        toggle.addEventListener("click", async () => {
            if (!sections.hasChildNodes()) {
                toggle.disabled = true;
                try {
                    await loadQuestions(link.href, sections);
                } catch {
                    window.location.assign(link.href);
                    return;
                } finally {
                    toggle.disabled = false;
                }
            }

            sections.hidden = !sections.hidden;
            toggle.setAttribute("aria-expanded", String(!sections.hidden));
        });
    }
});

async function loadQuestions(chapterUrl, sections) {
    const response = await fetch(chapterUrl);
    if (!response.ok) {
        throw new Error("Не удалось загрузить билет");
    }
    const chapter = new DOMParser().parseFromString(await response.text(), "text/html");
    const headings = chapter.querySelectorAll("main h3[id]");
    const list = document.createElement("ol");

    list.className = "section";
    for (const heading of headings) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        const target = new URL(chapterUrl);

        target.hash = heading.id;
        link.href = target.href;
        link.className = "header-in-summary";
        link.textContent = heading.textContent;
        item.className = "header-item";
        item.append(link);
        list.append(item);
    }
    sections.append(list);
}
