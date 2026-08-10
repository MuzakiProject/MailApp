import MainLayout from '../layout/Mainlayout.js';
import Mail from '../page/mail/mail.js';

const routes = {
    '/': () => MainLayout(Mail()),
}

export default function Index() {
    const path = window.location.pathname;
    const render = routes[path];
    return render ? render() : null;
}