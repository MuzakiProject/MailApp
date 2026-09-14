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
  <aside class="sidebar shadow rounded-r-[10px] h-screen p-4 bg-[#f5f5f5]">
    <div class="flex items-center">
      <div class="brand flex">
        <div class="w-[2.5rem] h-[2.5rem] rounded-[10px] border bg-gradient-to-t from-black to-gray-600 text-white flex justify-center items-center"><i class="fa-solid fa-envelope text-xl "></i></div>
        <div class="ml-2">
          <h2 class="sidebar-title font-medium"></h2>
          <p class="text-sm text-gray-500 u-name"></p>
        </div>
      </div>
      <div class="ml-auto collapse-btn">
        <button data-sidebar-toggle class="w-[2rem] aspect-square rounded bg-white text-black flex justify-center items-center cursor-pointer">
          <i class="fa-solid fa-sidebar text-xl font-light"></i>
        </button>
      </div>
    </div>
    <div class="flex flex-col justify-between h-[95%]">
      <ul class="mt-[1.5rem]">
      ${sidearray.map(i => `
        <li><a href="${i.link}"><button class="btn btn-sidebar mb-[0.5rem] ${path === i.link ? 'bg-white shadow-btn hover:bg-gray-50' : 'bg-[#f5f5f5] hover:bg-white'} transition text-black"><i class="${i.icon} mr-[0.3rem] text-gray-600"></i> <span class="sidebar-item-text">${i.name}</span></button></a></li>
        `).join('')}
      </ul>
      <ul class="border-t pt-[0.8rem] border-gray-300">
        <li><button class="btn btn-sidebar mb-[0.5rem] bg-[#f5f5f5] hover:bg-white transition text-black"><i class="fa-solid fa-user mr-[0.3rem] text-gray-600"></i> <span class="sidebar-item-text pf-name"></span></button></li>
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