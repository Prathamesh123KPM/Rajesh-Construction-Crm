import { Hero } from "../components/home/Hero";
import { About } from "../components/home/About";
import { Companies } from "../components/home/Companies";
import { Verticals } from "../components/home/Verticals";
import { Projects } from "../components/home/Projects";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { Achievements } from "../components/home/Achievements";
import { Clients } from "../components/home/Clients";
import { Leadership } from "../components/home/Leadership";
import { CSR } from "../components/home/CSR";
import { Careers } from "../components/home/Careers";
import { News } from "../components/home/News";
import { Contact } from "../components/home/Contact";

export function Home() {
  return (
    <div className="bg-light relative">
      <Hero />
      <About />
      <Companies />
      <Verticals />
      <Projects />
      <WhyChooseUs />
      <Achievements />
      <Clients />
      <Leadership />
      <CSR />
      <Careers />
      <News />
      <Contact />
    </div>
  );
}
