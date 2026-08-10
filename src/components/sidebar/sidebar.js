import './sidebar.css'

export default function Sidebar() {
  const sidebar = document.createElement('div');
  sidebar.className = 'sidebar';
  const ul = document.createElement('ul');
  const sidebarItems = ['Inbox', 'Sent'];
  sidebarItems.forEach( i => {
    const li = document.createElement('li');
    li.textContent = i ;
    ul.appendChild(li);
  })
  const h1 = document.createElement('h1');
  h1.textContent = 'Mail - App';
  h1.className = 'sidebar-title';
  sidebar.appendChild(h1);
  sidebar.appendChild(ul);
  return sidebar;
}