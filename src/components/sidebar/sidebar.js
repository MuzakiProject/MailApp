import './sidebar.css';

const sidearray = [
  {
    name: 'Inbox',
    icon: 'fa-solid fa-inbox',
    link: '/'
  },
  {
    name: 'Sent',
    icon: 'fa-solid fa-paper-plane',
    link: '/sent'
  },
  {
    name: 'Drafts',
    icon: 'fa-solid fa-file-alt',
    link: '/drafts'
  },
  {
    name: 'Trash',
    icon: 'fa-solid fa-trash',
    link: '/trash'
  }
];

const template = document.createElement('template');
const path = window.location.pathname;

template.innerHTML = `
 <aside class="sidebar h-screen overflow-hidden px-4 py-4">
  <!-- Header -->
  <div class="sidebar-header flex h-10 items-center">
    <div class="brand flex min-w-0 items-center">
      <div
        class="
          brand-icon
          flex h-10 w-10 shrink-0 items-center justify-center
          rounded-[10px]
          bg-gradient-to-t from-black to-gray-600
          text-white
        "
      >
        <i class="fa-solid fa-envelope text-xl"></i>
      </div>

      <div class="brand-text ml-3 min-w-0">
        <h2 class="sidebar-title truncate font-medium"></h2>
        <p class="u-name truncate text-sm text-gray-500"></p>
      </div>
    </div>

    <button
      data-sidebar-toggle
      type="button"
      class="
        collapse-btn
        ml-auto
        flex h-8 w-8 shrink-0
        cursor-pointer
        items-center justify-center
        rounded-md
        bg-white
        text-black
        transition
        hover:bg-gray-100
      "
    >
      <i class="fa-solid fa-sidebar text-lg"></i>
    </button>
  </div>

  <!-- Content -->
  <div class="sidebar-content flex h-[calc(100vh-4rem)] flex-col justify-between pt-6">
    
    <!-- Menu -->
    <ul class="space-y-1">
      ${sidearray.map(i => `
        <li>
          <a
            href="${i.link}"
            class="
              sidebar-link
              flex h-11 w-full items-center
              rounded-lg
              px-3
              transition
              ${
                path === i.link
                  ? 'bg-white shadow-btn'
                  : 'hover:bg-white'
              }
            "
          >
            <span
              class="
                sidebar-icon
                flex w-6 shrink-0
                items-center justify-center
                text-gray-600
              "
            >
              <i class="${i.icon}"></i>
            </span>

            <span class="sidebar-item-text ml-3 whitespace-nowrap">
              ${i.name}
            </span>
          </a>
        </li>
      `).join('')}
    </ul>

    <!-- Profile -->
    <ul class="border-t border-gray-300 pt-3">
      <li>
        <button
          type="button"
          class="
            sidebar-link
            flex h-11 w-full items-center
            rounded-lg
            px-3
            text-left
            transition
            hover:bg-white
          "
        >
          <span
            class="
              sidebar-icon
              flex w-6 shrink-0
              items-center justify-center
              text-gray-600
            "
          >
            <i class="fa-solid fa-user"></i>
          </span>

          <span class="sidebar-item-text pf-name ml-3 whitespace-nowrap"></span>
        </button>
      </li>
    </ul>

  </div>
</aside>
`;

export default function Sidebar() {
  const sidebar = template.content.cloneNode(true);

  sidebar.querySelector('.sidebar-title').textContent = 'Mail';
  sidebar.querySelector('.u-name').textContent = 'Your Massage';
  sidebar.querySelector('.pf-name').textContent = 'Your Name';
  return sidebar;
}