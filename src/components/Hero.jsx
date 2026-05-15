import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar, Image } from "react-bootstrap";
import logo from '../assets/logo.png';

export default function Hero() {
    const [toolTipOne, setToolTipOne] = useState(false);
    const [toolTipTwo, setToolTipTwo] = useState(false);

    return(
        <div className="hero d-flex flex-column justify-content-between">
            <Navbar sticky="top p-2" style={{ 'background': 'transparent' }}>
                <Image src={logo} alt="Lloyds bank logo" style={{ 'width': '100px' }}></Image>
            </Navbar>
            <section className="">
                <div className="text-white pb-5 ps-3">
                    <h1 style={{ fontWeight: '600' }}>Welcome</h1>
                    <p style={{ fontWeight: '400' }} className="fs-5">How would you like to calculate your mortgage?</p>
                    <Link to="/calculator" state={{ step: 'step7', direction: 'direct' }}>
                        <button className="heroButton" onMouseEnter={() => setToolTipOne(true)} onMouseLeave={() => setToolTipOne(false)}>Quick Calculculate</button>
                    </Link>
                    {toolTipOne && (
                        <div className="toolTip">
                            I already know my loan details.
                        </div>
                    )}
                    <Link to="/calculator" state={{ step: 'step1' }}>
                        <button className="heroButton" onMouseEnter={() => setToolTipTwo(true)} onMouseLeave={() => setToolTipTwo(false)}>Guided Setup</button>
                    </Link>
                    {toolTipTwo && (
                        <div className="toolTip">
                            Help me understand the numbers and calculate step by step.
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}