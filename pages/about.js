import Footer from '../components/Footer';
import Header from '../components/Header';
import Layout, { GradientBackground } from '../components/Layout';
import SEO from '../components/SEO';
import { getGlobalData } from '../utils/global-data';

export default function About({ globalData }) {
  return (
    <Layout>
      <SEO title={`About - ${globalData.name}`} description="About page" />
      <Header name={globalData.name} />
      <main className="w-full px-6">
        <h1 className="mb-8 text-3xl text-center lg:text-5xl">About</h1>
        <div className="prose dark:prose-invert mx-auto">
          <p className="text-lg leading-relaxed opacity-80">
            Welcome! This is a space to share thoughts, ideas, and stories.
            Thanks for stopping by.
          </p>
        </div>
      </main>
      <Footer copyrightText={globalData.footerText} />
      <GradientBackground
        variant="large"
        className="fixed top-20 opacity-40 dark:opacity-60"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
    </Layout>
  );
}

export function getStaticProps() {
  const globalData = getGlobalData();

  return { props: { globalData } };
}
