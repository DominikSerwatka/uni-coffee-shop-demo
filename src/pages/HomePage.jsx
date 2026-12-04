import Hero from '../components/Hero.jsx';
import Features from '../components/Features.jsx';
import Featured from '../components/Featured.jsx';
import CoffeeVote from '../components/CoffeeVote.jsx';
import OpeningHours from '../components/OpeningHours.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Featured />
      <CoffeeVote />
      <OpeningHours />
    </>
  );
}
