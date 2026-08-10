import './layout.css';
import Sidebar from '../components/sidebar/sidebar.js';

export default function MainLayout(components) {
  const mainlayout = document.createElement('div');
  mainlayout.className = 'mainlayout';
  components.className = 'components';
  const sidebar = Sidebar();
  mainlayout.appendChild(sidebar);
  mainlayout.appendChild(components);
  return mainlayout;
}