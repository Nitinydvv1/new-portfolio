export class SplitText {
  elements: HTMLElement[];
  words: HTMLElement[] = [];
  chars: HTMLElement[] = [];
  lines: HTMLElement[] = [];

  constructor(target: any, vars: { type?: string; linesClass?: string }) {
    let elems: HTMLElement[] = [];
    if (typeof target === "string") {
      elems = Array.from(document.querySelectorAll(target)) as HTMLElement[];
    } else if (Array.isArray(target)) {
      target.forEach((t) => {
        if (typeof t === "string") {
          elems.push(...(Array.from(document.querySelectorAll(t)) as HTMLElement[]));
        } else if (t instanceof HTMLElement) {
          elems.push(t);
        }
      });
    } else if (target instanceof HTMLElement) {
      elems = [target];
    } else if (target && target.length) {
      elems = Array.from(target) as HTMLElement[];
    }

    this.elements = elems;
    const type = vars.type || "words,chars";

    elems.forEach((elem) => {
      const originalText = elem.textContent || "";
      elem.innerHTML = "";

      if (type.includes("chars")) {
        const charsList: HTMLElement[] = [];
        for (let i = 0; i < originalText.length; i++) {
          const char = originalText[i];
          const span = document.createElement("span");
          span.style.display = "inline-block";
          if (char === " ") {
            span.innerHTML = "&nbsp;";
          } else {
            span.textContent = char;
          }
          elem.appendChild(span);
          charsList.push(span);
          this.chars.push(span);
        }
      } else if (type.includes("words")) {
        const wordsList = originalText.split(" ");
        wordsList.forEach((word, idx) => {
          const span = document.createElement("span");
          span.style.display = "inline-block";
          span.textContent = word;
          elem.appendChild(span);
          this.words.push(span);

          if (idx < wordsList.length - 1) {
            const space = document.createElement("span");
            space.style.display = "inline-block";
            space.innerHTML = "&nbsp;";
            elem.appendChild(space);
          }
        });
      } else {
        elem.textContent = originalText;
      }
    });
  }

  revert() {
    this.elements.forEach((elem) => {
      let text = "";
      if (this.chars.length) {
        text = this.chars.map((c) => (c.textContent === "\u00A0" ? " " : c.textContent)).join("");
      } else if (this.words.length) {
        text = this.words.map((w) => w.textContent).join(" ");
      } else {
        text = elem.textContent || "";
      }
      elem.innerHTML = text;
    });
  }
}
