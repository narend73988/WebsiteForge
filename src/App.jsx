
import './App.css';

import Header from './components/Header.jsx';
import StepCard from './components/StepCard.jsx';
import BusinessProfile from './components/BusinessProfile.jsx';

function App() {

  return (

    <div className="app">

      {/* Reusable Header */}
      <Header />

      <main>

        {/* Hero Section */}
        <section className="hero" id="home">

          <span className="tagline">
            Websites Made Simple
          </span>

          <h1>
            Your Business.
            <br />
            Your Website.
            <br />
            Your Identity.
          </h1>

          <p>
            Create a professional website for your business
            without writing a single line of code.
          </p>

          <a href="#how-it-works" className="primary-button">
            Create My Website →
          </a>

        </section>

        {/* How It Works */}
        <section className="how-it-works" id="how-it-works">

          <h2>How It Works</h2>

          <p className="section-description">
            Three simple steps to get your business online.
          </p>

          <div className="steps">

            <StepCard
              number="01"
              title="Enter Details"
              description="Provide your business information, products and photographs."
            />

            <StepCard
              number="02"
              title="Choose Design"
              description="Explore different website templates and select your favourite."
            />

            <StepCard
              number="03"
              title="Get Your Website"
              description="Generate and download your completed business website."
            />

          </div>

        </section>
        <BusinessProfile />

      </main>

      <footer className="footer">
        <p>© 2026 WebsiteForge. All rights reserved.</p>
      </footer>

    </div>

  );
}

export default App;