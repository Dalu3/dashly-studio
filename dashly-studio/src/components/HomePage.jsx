// Keep semantic homepage sections in the first React tree. Their own
// components gate animation, measurement, and pointer effects near the
// viewport; content does not wait for those enhancements to mount.
import { Hero } from "./hero/Hero";
import { MainPage } from "./MainPage.jsx";
import { EstimatorHost } from "./estimator/EstimatorHost.jsx";
import { SelectedWork } from "./selected-work/SelectedWork";
import Packages from "./Packages.jsx";
import Stages from "./Stages.jsx";
import Testimonials from "./testimonials/Testimonials.jsx";
import FAQ from "./FAQ.jsx";
import Contact from "./contact/Contact";
import { HomeJournal } from "./journal/HomeJournal";
import "./HomePage.css";

export default function HomePage() {
    return (
        <main id="main-content" tabIndex={-1}>
            <Hero>
                <MainPage />
            </Hero>
            <SelectedWork />
            <Packages />
            <Stages />
            <Testimonials />
            <div className="home-flow">
                <HomeJournal />
                <FAQ />
                <Contact />
            </div>
            <EstimatorHost />
        </main>
    );
}
