import { useState } from "react";
import { Navbar, Image } from "react-bootstrap";
import logo from '../assets/logo.png';

export default function Hero() {
    const [toolTipOne, setToolTipOne] = useState(false);
    const [toolTipTwo, setToolTipTwo] = useState(false);

    return(
        <div className="hero">
            <Navbar sticky="top p-2" style={{ 'background': 'transparent' }}>
                <Image src={logo} alt="Lloyds bank logo" style={{ 'width': '100px' }}></Image>
            </Navbar>
            <section>
                <div style={{ height: '200px' }}></div>
                <div className="text-white ms-3 pb-5">
                    <h1 style={{ fontWeight: '600' }}>Welcome</h1>
                    <p style={{ fontWeight: '400' }} className="fs-5">How would you like to calculate your mortgage?</p>
                    <button className="heroButton" onMouseEnter={() => setToolTipOne(true)} onMouseLeave={() => setToolTipOne(false)}>Quick Calculculate</button>
                    {toolTipOne && (
                        <div className="toolTip">
                            I already know my loan details.
                        </div>
                    )}
                    <button className="heroButton" onMouseEnter={() => setToolTipTwo(true)} onMouseLeave={() => setToolTipTwo(false)}>Guided Setup</button>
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