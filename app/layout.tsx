
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        {/* JupiterのCSSとスクリプトをCDNから強制的に読み込む */}
        <script src="https://terminal.jup.ag/main-v3.js" defer />
        <meta name="referrer" content="no-referrer" />
      </head>
      <body style={{ fontFamily: 'sans-serif', margin: 0, backgroundColor: '#0f1419' }}>
        {children}
      </body>
    </html>
  );
}