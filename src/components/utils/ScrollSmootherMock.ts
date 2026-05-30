import { ScrollTrigger } from "gsap/ScrollTrigger";

export class ScrollSmoother {
  isPaused: boolean = false;

  static create(_options: any) {
    const instance = new ScrollSmoother();
    return instance;
  }

  paused(val?: boolean) {
    if (val !== undefined) {
      this.isPaused = val;
      if (val) {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
      } else {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      }
      return this;
    }
    return this.isPaused;
  }

  scrollTop(val?: number) {
    if (val !== undefined) {
      window.scrollTo(window.scrollX, val);
      return val;
    }
    return window.scrollY;
  }

  scrollTo(target: any, smooth?: boolean, _position?: string) {
    let y = 0;
    if (typeof target === "number") {
      y = target;
    } else {
      const elem = typeof target === "string" ? document.querySelector(target) : target;
      if (elem) {
        y = elem.getBoundingClientRect().top + window.scrollY;
      }
    }

    if (smooth) {
      window.scrollTo({
        top: y,
        behavior: "smooth"
      });
    } else {
      window.scrollTo(window.scrollX, y);
    }
  }

  static refresh(_val?: boolean) {
    ScrollTrigger.refresh();
  }
}
