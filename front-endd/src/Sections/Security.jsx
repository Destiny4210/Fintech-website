import React from 'react';
import Button from '../Components/Button';

const Securitysect = () => {
    return (
        <section className='securitysect'>
            <div className="sec-img"><img src="/Group 469291.png" alt="Bankings" width="380px" /></div>
            <div className="sec-txt">
                <button className='fire3'><img src="/Vector (19).svg" alt="" />TRUSTWORTHINESS</button>
                <div className="greentxtd">
                    <h1>WE VALUE YOUR TRUST <br /> AND SECURITY </h1>
                    <p>Our Mission is to make Finance More Accessible, Transparent and Secure <br /> For Everyone With Cutting </p>
                    <section className="btn-cir">
                        <Button text="Get Started" />
                        <div className="circle">
                            <span className="rotated-arrow">↑</span>
                        </div>
                    </section>
                </div>
            </div>
        </section>
    );
};

export default Securitysect;
