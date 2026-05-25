import Navbar from "../components/Navbar";
import ImageSlider from "../components/ImageSlider";
import Footer from "../components/Footer";
import "../styles/home.scss";

// Home is intentionally lean — it just composes the three main pieces.
// All the slider logic lives in ImageSlider, all footer logic in Footer.
// This keeps each file focused and easy to change independently.

function Home() {
  return (
    <div className="home">
      <Navbar />
      <ImageSlider />

      {/* ── Welcome strip below the slider ── */}
      <section className="home__welcome">
        <h2 className="home__welcome-title">The World Is Waiting</h2>
        <p className="home__welcome-body">
          We've walked the dusty lanes of Rajasthan, chased sunsets in Santorini,
          and stood speechless on the Serengeti. This is where those stories live.
          Explore by region, read fellow travellers' blogs, or reach out — we'd
          love to hear where <em>you're</em> headed next.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default Home;