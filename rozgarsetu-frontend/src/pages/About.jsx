import {
  HiOutlineUsers,
  HiOutlineShieldCheck,
  HiOutlineBolt,
  HiOutlineEye,
  HiOutlineHandRaised
} from "react-icons/hi";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">

      {/* HERO */}
      <section className="about-hero">
        <h1>About RozgarSetu</h1>
        <p>
          Connecting Hands to Opportunities through trust, dignity,
          and inclusive technology.
        </p>
      </section>

      {/* OUR STORY */}
      <section className="about-section">
        <h2>Our Story</h2>
        <p>
          RozgarSetu was born from a simple yet powerful idea: that every
          skilled individual deserves a chance to build a better future.
          We saw a gap in the Indian employment landscape, where millions
          of talented pink- and blue-collar workers struggled to find
          consistent, dignified work, while consumers and businesses
          found it hard to connect with reliable professionals.
        </p>
        <p>
          As students of the International Institute of Information Technology,
          we created RozgarSetu with the aim of leveraging technology to
          empower workers, strengthen communities, and make opportunity
          accessible to everyone.
        </p>
      </section>

      {/* CORE VALUES */}
      <section className="about-section values">
        <h2>Our Core Values</h2>

        <div className="values-grid">

          <div className="value-card">
            <HiOutlineHandRaised className="value-icon" />
            <h3>Dignity of Labor</h3>
            <p>
              We believe in respecting every profession and providing
              dignified opportunities for all.
            </p>
          </div>

          <div className="value-card">
            <HiOutlineUsers className="value-icon" />
            <h3>Inclusivity</h3>
            <p>
              Our platform is built to be accessible and welcoming
              to everyone, regardless of background.
            </p>
          </div>

          <div className="value-card">
            <HiOutlineShieldCheck className="value-icon" />
            <h3>Trust</h3>
            <p>
              We foster a secure and reliable environment for both
              workers and employers.
            </p>
          </div>

          <div className="value-card">
            <HiOutlineBolt className="value-icon" />
            <h3>Simplicity</h3>
            <p>
              We make the process of finding and posting jobs
              straightforward and hassle-free.
            </p>
          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="about-section mission-vision">

        <div className="mv-card">
          <HiOutlineHandRaised className="mv-icon" />
          <h3>Our Mission</h3>
          <p>
            To connect every skilled pink and blue-collar worker in India
            with dignified and reliable job opportunities, transforming
            the employment landscape and empowering individuals to achieve
            economic independence.
          </p>
        </div>

        <div className="mv-card">
          <HiOutlineEye className="mv-icon" />
          <h3>Our Vision</h3>
          <p>
            To create a future where skills are the primary currency
            for economic empowerment, accessible to all, and where every
            worker is valued, respected, and has the tools to build a
            prosperous life.
          </p>
        </div>

      </section>

    </div>
  );
}
