const columns = [
    {title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap']},
    {title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact']},
    {title: 'Resources', links: ['Help center', 'Guides', 'API docs', 'Status']},
    {title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Security']},
];

export default function Footer() {
    return(
        <footer className="footer" data-theme="dark">
            <div className="footer--grid grid grid-cols-2 md:grid-cols-4 gap-24">
                {columns.map((column) => (
                    <div key={column.title}>
                        <h2 className="footer--title">{column.title}</h2>
                        {column.links.map((link) => (
                            <a key={link} href="#" className="footer--link">{link}</a>
                        ))}
                    </div>
                ))}
            </div>
            <p className="footer--copy">© 2026 FlowDesk. Training project.</p>
        </footer>
    );
}