import {Link} from 'react-router';
import heroImage from '../assets/illustrations/hero-board-preview.svg';
import heroImage2x from '../assets/illustrations/hero-board-preview@2x.png';
import LogoStrip from '../components/LogoStrip';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import FAQ from '../components/FAQ';
import TestimonialSlider from '../components/TestimonialSlider';

export default function HomePage() {
    return (
        <>
        <section className='hero'>
            <div>
                <p className='hero--badge'>New: Board view with drag and drop</p>
                <h1 className='hero--title'>Plan, track and ship your team's work in one place</h1>
                <p className='hero--text'>FlowDesk brings tasks, boards and project progress together, so everyone knows what to do next.</p>
                <div className='flex flex-wrap gap-12'>
                    <Link to="/signup" className='button button--primary'>Start free trial</Link>
                    <Link to="/login" className='button button--secondary'>See the app</Link>
                </div>
                <p className='hero--note'>14-day free trial. No credit card needed.</p>
            </div>
            <img className='hero--image' src={heroImage} srcSet={`${heroImage} 1x, ${heroImage2x} 2x`} width="600" height="256" alt="FlowDesk board preview with three columns of task cards"/>
        </section>
        <LogoStrip/>
        <Features/>
        <HowItWorks/>
        <TestimonialSlider/>
        <FAQ/>
        </>
    );
}