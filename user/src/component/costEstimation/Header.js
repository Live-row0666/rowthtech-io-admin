import React from 'react';
import calculate11 from '../../Assets/calculate11.png';

const Header = () => (
  <div className='mt-5 pt-md-4 pt-3  text-center' style={{ textAlign: 'center', marginTop: 32 }}>
    {/* <div className="d-flex justify-content-center align-items-center my-3">
      <div
        className="shadow d-flex align-items-center justify-content-center px-2 py-2 rounded-pill"
        style={{
          maxWidth: "160px",
          width: "100%",
          backgroundColor: "white",
        }}
      >
        <img
          src={calculate11}
          alt="Calculator"
          className="me-2 img-fluid"
          style={{ width: "25px", height: "auto" }}
        />
        <span
          className="calc-text text-nowrap"
          style={{
            fontSize: "clamp(15px, 2vw, 16px)",
            fontWeight: 500,
          }}
        >
          Calculator
        </span>
      </div>
    </div> */}


    <h1 className='font_work' style={{ fontWeight: 600, margin: '24px 0 12px', color: '#060E41' }}>
      How much does it cost to create an app?
    </h1>
    <p className='d-lg-block d-none' style={{ fontSize: 20, color: '#060E41', maxWidth: 700, margin: '0 auto' }}>
      Learn what it takes to create your app! RowthTech calculator makes a rough estimate of all app development costs. Ready?
    </p>
  </div>
);

export default Header; 