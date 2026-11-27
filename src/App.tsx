import Hero from './sections/Hero';
import BeforeStart from './sections/BeforeStart';
import TwoWays from './sections/TwoWays';
import WhatToMake from './sections/WhatToMake';
import Workshop from './sections/Workshop';
import Examples from './sections/Examples';
import GoFurther from './sections/GoFurther';
import Footer from './sections/Footer';
import Navigation from './components/Navigation';

function App() {
  return (
    <div className="min-h-screen bg-concafras-dark text-gray-200 overflow-x-hidden">
      <div className="noise-overlay" />
      <Navigation />
      <Hero />
      <BeforeStart />
      <TwoWays />
      <WhatToMake />
      <Workshop />
      <Examples />
      <GoFurther />
      <Footer />
    </div>
  );
}

export default App;
