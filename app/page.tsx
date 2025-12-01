
import Footer from "@/components/Footer/Footer";
import EndpointsSection from "@/components/EndpointsSection/EndpointsSection";
import FeaturesGrid from "@/components/FeaturesGrid/FeaturesGrid";
import Hero from "@/components/Hero/Hero";
import styles from './home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.backgroundGradient}></div>      
      <main className={styles.main}>
        <Hero />
       <FeaturesGrid />
       <EndpointsSection />
       <Footer />
      </main>
    </div>
  );
}

