import React from 'react';
import Button from '../Components/Button';

const Footer = () => {
    return (
        <section className='footer'>
            <img src="/Frame 1000011520.png" alt="Bankings" />
            <div className="li">
                <nav>
                    <ul className="nav-linkss">
                        <li>Personal Loan</li>
                        <li>One Card</li>
                        <li>Savings</li>
                        <li>Checking</li>
                        <li>Contact</li>
                        <li>Help</li>
                        <li>Support</li>
                    </ul>
                </nav>
            </div>
            <div className="soc-img">
                <img src="/Frame 1000003573.svg" alt="Bankings" />
                <img src="/Frame 1000003603.svg" alt="Bankings" />
                 <img src="/Frame 1000003604.svg" alt="Bankings" />
                 <img src="/Frame 1000003602.svg" alt="Bankings" />
                
            </div>
            <div className="footertxt">
                <div className="h1"><h1 className='feed'>Send Your Feedback:</h1> <h1>macergubyx</h1>
            </div></div>
            <div className="footer-hr">
                <span>Privacy Policy </span>
                <div className="v-line"></div>
                  <span>Terms and Condition </span>
                <div className="v-line"></div>
                  <span>Cookie Notice </span>
                <div className="v-line"></div>
                  <span>Copyright Policy </span>
                <div className="v-line"></div>
                  <span>Data Policy </span>
                <div className="v-line"></div>
            </div>
                <h1 className='reser'>@2025 Design Monks All Rights Reserved</h1>
        </section>
    );
};

export default Footer;
