import Head from 'next/head';
import '../../../shared/base.css';
export default function App({ Component, pageProps }) {
  return <><Head><title>Mesa de Casa</title></Head><Component {...pageProps} /></>;
}
