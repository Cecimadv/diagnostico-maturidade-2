import '../styles/globals.css'
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Diagnóstico de Maturidade Empresarial | Anna Carolina Cecim</title>
        <meta name="description" content="Descubra onde seu negócio está vulnerável antes que isso se torne um problema" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
