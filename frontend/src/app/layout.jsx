import './globals.css'

export const metadata = {
    title: 'VaiMenos - Comparador de Preços de Transporte',
    description: 'Compare preços de Uber, 99 e InDrive em tempo real',
    keywords: ['transporte', 'uber', '99', 'indrive', 'comparador', 'preços'],
    authors: [{ name: 'VaiMenos' }],
    viewport: 'width=device-width, initial-scale=1',
    themeColor: '#667eea',
}

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR">
            <body>{children}</body>
        </html>
    )
}
