const AI_OVERVIEW_CLASSES = ['bzXtMb', 'M8OgIe', 'dRpWwb'];

function removeAIOverview() {
  const selector = '.bzXtMb.M8OgIe.dRpWwb';
  const elements = document.querySelectorAll(selector);
  elements.forEach(el => {
    const parent = el.parentElement;
    el.remove();
    if (parent && parent.children.length === 0 && parent !== document.body) {
      parent.remove();
    }
  });

  document.querySelectorAll('[data-attrid="wa:/description"]').forEach(el => {
    const wrapper = el.closest('.bzXtMb, .M8OgIe, .dRpWwb');
    if (wrapper) wrapper.remove();
  });
}

function injectHideStyle() {
  const style = document.createElement('style');
  style.id = 'no-ai-overview-style';
  style.textContent = `
    .bzXtMb.M8OgIe.dRpWwb,
    .bzXtMb.M8OgIe,
    .bzXtMb.dRpWwb,
    .M8OgIe.dRpWwb {
      display: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
}

injectHideStyle();
removeAIOverview();

const observer = new MutationObserver(() => {
  removeAIOverview();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

document.addEventListener('DOMContentLoaded', removeAIOverview);
window.addEventListener('load', removeAIOverview);
