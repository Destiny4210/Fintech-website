import React from 'react';
import Button from '../Components/Button';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className='fi'>FINANCE WITH <br /> SECURITY AND</h1> <h1 className='fe'> FLEXIBILITY</h1>
        <p>
          No-Fee Checking Account With Cash Back Rewards. <br />
          Enjoy Fee-Free Banking And Earn Cash Back On Your <br />
          Everyday Purchases.
        </p>

        <section className="btn-cir">
          <Button text="Open Account" />
          <div className="circle">
            <span className="rotated-arrow">↑</span>
          </div>
        </section>
      </div>

      <div className="hero-image">
        <img src="/Group469294.png" alt="Bankings" width="" />
      </div>
    </section>
  );
};

export default HeroSection;
