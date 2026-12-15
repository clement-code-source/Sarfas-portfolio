// jest-dom adds custom jest matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

// Browser APIs the site uses that jsdom does not provide
const noop = () => {};
class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = ObserverStub;
window.IntersectionObserver = ObserverStub;
window.scrollTo = noop;
window.matchMedia = (query) => ({
  matches: false,
  media: query,
  addEventListener: noop,
  removeEventListener: noop,
  addListener: noop,
  removeListener: noop,
});
HTMLCanvasElement.prototype.getContext = () => null;
