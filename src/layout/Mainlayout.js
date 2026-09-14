import './layout.css';
import Sidebar from '../components/sidebar/sidebar.js';

const template = document.createElement('template');

template.innerHTML = `
    <div class="main-layout">
    </div>
  `;



export default function MainLayout(components) {
  const fragment = template.content.cloneNode(true);
  const mainLayout = fragment.querySelector('.main-layout');

  const sidebar = Sidebar();
  const sidebarToggle = sidebar.querySelector('[data-sidebar-toggle]');

  const Brand = sidebar.querySelector('.brand');
  const BtnCollapse = sidebar.querySelector('.collapse-btn');
  const sidebarItemText = sidebar.querySelectorAll('.sidebar-item-text');
  const sidebarButtons = sidebar.querySelectorAll('.btn-sidebar');

  sidebarToggle.addEventListener('click', () => {
    mainLayout.classList.toggle('sidebar-collapsed');
    const isCollapsed = mainLayout.classList.contains('sidebar-collapsed');
    const icon = BtnCollapse.querySelector('i');

    Brand.style.display = isCollapsed ? 'none' : 'flex';
    BtnCollapse.classList.toggle('mr-auto', isCollapsed);
    icon.classList.toggle('fa-sidebar-flip', isCollapsed);
    icon.classList.toggle('fa-sidebar', !isCollapsed);

    sidebarButtons.forEach(button => {
      button.classList.toggle('none', isCollapsed);
      button.classList.toggle('text-center', isCollapsed);
    })

    sidebarItemText.forEach(item => {
      item.style.display = isCollapsed ? 'none' : 'inline';
    });

  });

  fragment.querySelector('.main-layout').appendChild(sidebar);
  fragment.querySelector('.main-layout').appendChild(components);
  return fragment;
}