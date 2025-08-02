import React from 'react';

const NavBar = () => {
  return (
    <nav className="navbar">
       <img src="/upgrade-inc-logo-vector-removebg-preview 1.svg" alt="Bankings" width="120px" />
      <ul className="nav-links">
        <li>Personal Loan</li>
        <li>Credit Line</li>
        <li>Savings</li>
        <li>Checking</li>
        <li>Help</li>
      </ul>
      <button className="sign-in">Sign In</button>
    </nav>
  );
};

export default NavBar;
