import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Digitalisation from "./components/Digitalisation";
import JeuxLoterie from "./components/Jeux-loterie";
import UssdMobile from "./components/UssdMobile";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Digitalisation />
        <JeuxLoterie />
        <UssdMobile />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
