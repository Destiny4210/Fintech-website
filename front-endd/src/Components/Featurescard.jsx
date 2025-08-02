import React from 'react';

const Featurescard = () => {
    return (
        <section className="mainfeat">
            <div className="mainfeat1">
                <div className="fea1">
                    <div className="fea-img">
                        <img src="/Frame 1000011464.png" alt="Bankings" width="280px" />
                    </div>

                </div>
                <div className="fea2">
                    <div className="featxt">
                        <button className='fire'><img src="/Vector (19).svg" alt="" />About us</button>
                        <h1>ALL YOUR MONEY <br /> NEEDS IN ONE APP</h1>
                        <div className="feasub">
                            <div className="feasub1">
                                <div className="gree-scr"></div>
                                <div className="greentxtb">
                                    <h1>Expenses Tracker</h1>
                                    <p>Our Comprehensive selections of medications, supplements annd healthcare products</p>
                                </div>
                            </div>
                            <div className="feasub1">
                                <div className="gree-scrb"></div>
                                <div className="greentxt">
                                    <h1>Crypto Connection</h1>
                                    <p>From Advanced imaging technology such as MRI and CT scanners to precision surgical tools</p>
                                </div>
                            </div>
                            <div className="feasub1">
                                <div className="gree-scrb"></div>
                                <div className="greentxt">
                                    <h1>Expenses Tracker</h1>
                                    <p>Our Comprehensive selections of medications, supplements annd healthcare products</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mainfeat2">
                <div className="txtfea3">
                    <button className='fire'><img src="/Vector (19).svg" alt="" />About us</button>
                    <div className="greentxtc">
                        <h1>ALL THE FEATURES <br />IN ONE APP</h1>
                        <p>Get 3% Cashback on Everyday purchases 2% On <br />Everything used</p>
                        <p>Extra spending power when you have Rewards, Checking <br /> through Upgrades</p>
                        <section className="btn-cir"> <button className='btn2'>Get Started</button>
                            <div className="circle2">
                                <span className="rotated-arrowb">↑</span>
                            </div>
                        </section>


                    </div>
                </div>
                <div className="fea-imgb">
                    <img src="/Group 469289.png" alt="Bankings" width="280px" />
                </div>

            </div>
        </section>
    );
};

export default Featurescard;
