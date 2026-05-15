import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Form, Button } from "react-bootstrap";

export default function Calculator() {
    const location = useLocation();
    const navigate = useNavigate();
    const [number, setNumber] = useState(0);
    const [text, setText] = useState("");
    const [formData, setFormData] = useState({
        'homeType': '',
        'homePrice': 0,
        'downPayment': 0,
        'loanTerm': 0,
        'interestRate': 0,
        'propertyTaxes': 0,
        'propertyInsurance': 0
    });

    const [result, setResult] = useState(0);

    useEffect(() => {
        if (!location.state) {
            console.log("No state");
            navigate('/');
        }
    }, []);

    const steps = {
        'step1': {
            'step': 'Step 1',
            'question': 'What kind of property are you buying?',
            'item': 'homeType',
            'options': [
                'Personal House',
                'Apartment/Condo',
                'Land',
                'Investment Property'
            ]
        },
        'step2': {
            'step': 'Step 2',
            'question': 'How much does the property cost?',
            'item': 'homePrice'
        },
        'step3': {
            'step': 'Step 3',
            'question': 'How much money will you pay upfront?',
            'helper': '*Your down payment reduces the amount you need to borrow',
            'item': 'downPayment'
        },
        'step4': {
            'step': 'Step 4',
            'question': 'How long do you want to repay the loan?',
            'helper': '*Longer loans usually have lower monthly payments but cost more in interest overall.',
            'item': 'loanTerm',
            'options': [
                '10 years',
                '15 years',
                '20 years',
                '25 years',
                '30 years',
                'Other'
            ]
        },
        'step5': {
            'step': 'Step 5',
            'question': 'Do you know your interest rate?',
            'item': 'interestRateChooser',
            'options': [
                'Yes',
                'No'
            ]
        },
        'step5a': {
            'step': 'Step 5',
            'question': 'Please enter the interest rate value you were given',
            'item': 'interestRate'
        },
        'step6': {
            'step': 'Step 6',
            'question': 'Do you want to include property taxes and insurance?',
            'helper': '*These costs are often included in your monthly mortgage payment.',
            'item': 'taxesChooser',
            'options': [
                'Yes',
                'No'
            ]
        },
        'step6a': {
            'step': 'Step 6',
            'question': 'Please enter your property taxes and insurance',
            'item': 'propertyTaxes',
        },
    }

    const navigateChooser = (item, option) => {
        if (item == 'interestRateChooser') {
            if (option == 'Yes') {
                navigate("/calculator", {state: {step: 'step5a'}})
            } else {
                const newForm = formData;
                newForm['interestRate'] = 3.75;
                setFormData(newForm);

                alert("An automatic interest rate of 3.75% based on the Bank of England's base rate has been added")
                const nextStep = 'step' + String(Number(location.state?.step.at(-1)) + 1)
                navigate("/calculator", {state: {step: nextStep}})
            }
        } else {
            if (option == 'Yes') {
                navigate("/calculator", {state: {step: 'step6a'}})
            } else {
                const nextStep = 'step' + String(Number(location.state?.step.at(-1)) + 1)
                navigate("/calculator", {state: {step: nextStep}})
            }
        }
    }

    const buttonClick = (item, value=null) => {
        if (value) {
            const newForm = formData;
            if (item == 'loanTerm') {
                newForm[item] = Number(value.match(/\d+/g)[0]);
            } else {
                newForm[item] = value;
            }
            setFormData(newForm);
        }
        setNumber(0);
        setText("");

        const currentStep = location.state?.step
        const nextStep = 'step' + String(Number(currentStep.match(/\d+/g)[0]) + 1)
        navigate("/calculator", {state: {step: nextStep}})
    }

    const inputChange = (item, value) => {
        setNumber(value);
        const newForm = formData;
        newForm[item] = value;
        setFormData(newForm);
    }

    const calculate = () => {
        const monthlyRate = formData['interestRate'] / 12/100;
        const totalPayments = formData['loanTerm'] * 12;
        const principal = formData['homePrice'] - formData['downPayment'];

        let basePayment
        if (monthlyRate === 0) {
            basePayment = Math.floor(principal / totalPayments)
        } else {
            const rateFactor = Math.pow(1 + monthlyRate, totalPayments);
            console.log(principal, monthlyRate, totalPayments)
            basePayment = Math.floor(principal * (monthlyRate * rateFactor) / (rateFactor - 1))
        }

        if (formData['propertyTaxes'] != 0 && formData['propertyInsurance'] != 0) {
            const monthlyTax = ((formData['propertyTaxes'] / 100) * principal) / 12;
            const monthlyInsurance = ((formData['propertyInsurance'] / 100) * principal) / 12;

            const totalPayment = Math.floor(basePayment + monthlyTax + monthlyInsurance);
            setResult(totalPayment);
        } else {
            setResult(basePayment);
        }
    }

    return(
        <div>
            {
                location.state?.step != 'step7' ?
                <Form>
                    <h1 className="form-title">Mortgage Calculator - <span>{steps[location.state?.step]['step']}</span></h1>
                    <Form.Group className="mb-3 mt-5 text-center" controlId={location.state?.step}>
                        <Form.Label className="fs-5 form-label">{steps[location.state?.step]['question']}</Form.Label>
                        <br />
                        {steps[location.state?.step]['helper'] ? <Form.Text className="ms-5">{steps[location.state?.step]['helper']}</Form.Text> : null}
                        <div className="d-flex flex-column">
                            {steps[location.state?.step]['options'] && steps[location.state?.step]['options'].map((option) => {
                                return option != "Other" ? 
                                <div key={option} className="m-1 w-50 mx-auto">
                                    {steps[location.state?.step]['item'] == 'interestRateChooser' || steps[location.state?.step]['item'] == 'taxesChooser' ?
                                        <Button className="w-100 border border-black border-2 rounded-4 btn btn-light" onClick={() => navigateChooser(steps[location.state?.step]['item'], option)}>{option}</Button> :
                                        <Button className="w-100 border border-black border-2 rounded-4 btn btn-light" onClick={() => buttonClick(steps[location.state?.step]['item'], option)}>{option}</Button> 
                                    }
                                </div>
                                    :
                                    <div key={option} className="w-50 mx-auto mt-4 text-start">
                                        <Form.Text>Enter the number of years</Form.Text>
                                        <Form.Control className="border border-3" type="number" value={number} onChange={e => inputChange(steps[location.state?.step]['item'], e.target.value)} />
                                        <div className="text-center mt-3">
                                            <Button className="border border-black border-1 rounded-2 btn btn-light" onClick={() => buttonClick(steps[location.state?.step]['item'])}>Next</Button>
                                        </div>
                                    </div>
                            })}
                            {!steps[location.state?.step]['options'] && (
                                <div className="w-25 mx-auto">
                                    {location.state?.step == 'step6a' ?
                                    <div>
                                        <Form.Text>Property Taxes (% of principal)</Form.Text>
                                        <Form.Control type="number" value={formData['propertyTaxes']} onChange={e => setFormData({...formData, propertyTaxes: e.target.value})} />
                                        <Form.Text>Insurance (% of principal)</Form.Text>
                                        <Form.Control type="number" value={formData['propertyInsurance']} onChange={e => setFormData({...formData, propertyInsurance: e.target.value})} />
                                        <Button className="mt-3 border border-black border-1 rounded-2 btn btn-light" onClick={() => buttonClick(steps[location.state?.step]['item'])}>Next</Button>
                                    </div> :
                                    <div>
                                        <Form.Control type="number" value={number} onChange={e => inputChange(steps[location.state?.step]['item'], e.target.value)} />
                                        <Button className="mt-3 border border-black border-1 rounded-2 btn btn-light" onClick={() => buttonClick(steps[location.state?.step]['item'])}>Next</Button>
                                    </div>   
                                    }
                                </div>
                            )}
                        </div>
                    </Form.Group>
                </Form> 
                :
                <Form className="w-75 mx-auto mt-4 p-4 border border-2 rounded-2">
                    <Form.Group className="mb-3">
                        <Form.Label>Home Price</Form.Label>
                        <Form.Control type="number" value={formData['homePrice']} onChange={e => setFormData({...formData, homePrice: e.target.value})}></Form.Control>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>DownPayment</Form.Label>
                        <Form.Control type="number" value={formData['downPayment']} onChange={e => setFormData({...formData, downPayment: e.target.value})}></Form.Control>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Interest Rate</Form.Label>
                        <Form.Control type="number" value={formData['interestRate']} onChange={e => setFormData({...formData, interestRate: e.target.value})}></Form.Control>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Loan Term (in years)</Form.Label>
                        <Form.Control type="number" value={formData['loanTerm']} onChange={e => setFormData({...formData, loanTerm: e.target.value})}></Form.Control>
                    </Form.Group>
                    {(formData['propertyTaxes'] != 0 || location.state?.direction == 'direct') && (
                        <div>
                            <Form.Group className="mb-3">
                            <Form.Label>Property Tax (% of principal)</Form.Label>
                            <Form.Control type="number" value={formData['propertyTaxes']} onChange={e => setFormData({...formData, propertyTaxes: e.target.value})}></Form.Control>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Insurance (% of principal)</Form.Label>
                            <Form.Control type="number" value={formData['propertyInsurance']} onChange={e => setFormData({...formData, propertyInsurance: e.target.value})}></Form.Control>
                        </Form.Group>
                        </div>  
                    )}
                    <div className="text-center">
                        <Button className="border border-black border-2 rounded-4 btn btn-light" onClick={calculate}>Calculate</Button>
                    </div>
                    {result !== 0 && (
                        <div className="text-center mt-3">
                            <p>Your expected monthly payment is</p>
                            <p className="border border-2 w-50 mx-auto p-3 rounded-3">{result}</p>
                        </div>
                    )}
                </Form>
            }
        </div>
    )
}