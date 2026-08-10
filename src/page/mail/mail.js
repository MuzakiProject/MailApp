
export default function Mail() {
    const mailPage = document.createElement('div');
    mailPage.innerHTML = `
    <h1>Mail Page</h1>
    <p>This is the mail page content.</p>
    `;
    mailPage.className = 'mail-page';
    return mailPage;
}