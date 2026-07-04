import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { useEffect, useState } from 'react';

function MyApp({ Component, pageProps }: AppProps) {
  // theme handling for dark mode
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
  }, []);

  return <Component {...pageProps} />;
}

export default MyApp;
