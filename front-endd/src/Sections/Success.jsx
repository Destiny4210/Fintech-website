import React from 'react';
import Button from '../Components/Button';

const Successsect = () => {
    return (
        <section className='successsect'>
            <div className="success1">
                <button className='fire6'><img src="/Vector (19).svg" alt="" />SERVICES</button>
                <h1>CAN HELP YOU ACHIEVE <br />FINANCIAL SUCCESS</h1>
            </div>
            <div className="success2">
                <img src="/Frame 1000011516.png" alt="Bankings" />
            </div>
            <div className="success3">
                <img src="/Frame 1000011499.png" alt="Bankings" />
            </div>
            <div className="success4">
                <img src="/Frame 1000011500.png" alt="" />
            </div>
            <section className="btn-cir"> <button className='btn3'>Get Started</button>
                <div className="circle2">
                    <span className="rotated-arrowb">↑</span>
                </div>
            </section>
        </section>
    );
};

export default Successsect;
