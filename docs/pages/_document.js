import Document, { Html, Head, Main, NextScript } from 'next/document'
export default class extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx)
    return { ...initialProps }
  }
  render() {
    return (
      <Html lang="en">
        <Head>

          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Titillium+Web:wght@400;600;700;900&display=swap"
            rel="stylesheet"
          />

          <link rel="preconnect" href="https://videos.pexels.com" />
        </Head>
        <body style={{ backgroundColor: '#050505', color: '#ffffff', margin: 0 }}>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
