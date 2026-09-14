const template = document.createElement('template');

template.innerHTML = `
  <div class="mail-page">
  </div>
`;

export default function Mail() {
    const fragment = template.content.cloneNode(true);
    return fragment;
}