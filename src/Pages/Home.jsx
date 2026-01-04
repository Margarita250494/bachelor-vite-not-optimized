import React from "react";
import Navbar from "../Components/Navbar.jsx";
import Hero from "../Components/Hero.jsx";
import Info from "../Components/Info.jsx";
import About from "../Components/About.jsx";
import BookAppointment from "../Components/BookAppointment.jsx";
import Reviews from "../Components/Reviews.jsx";
import Doctors from "../Components/Doctors.jsx";
import Footer from "../Components/Footer.jsx";

function Home() {
  return (
    <div className="home-section">
      <Navbar />
      <Hero />
      <Info />
      <About />
      <BookAppointment />
      <Reviews />
      <Doctors />
      <Footer />
    </div>
  );
}

export default Home;
