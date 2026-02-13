import './globals.css';

export const metadata = {
  title: 'GitProfile Analyzer — Turn Repositories into Recruiter-Ready Proof',
  description: 'Analyze your GitHub profile, get a recruiter-ready portfolio score, and receive actionable recommendations to make your projects stand out.',
  keywords: 'GitHub, portfolio, analyzer, recruiter, developer, profile, score, code quality',
  openGraph: {
    title: 'GitProfile Analyzer',
    description: 'Turn your GitHub repositories into recruiter-ready proof. Get scored, get better.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0a0a0f" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
