import { useState, useMemo, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import { Card, Button, Modal } from 'react-bootstrap';
import './BundlesSection.scss';

import { BundleInfo, Bundles, BundleType } from '../../data/bundles';

import SCAGImage from '../../images/scag.png';
import StihlImage from '../../images/stihl.png';

export default function BundlesSection()
{
   const cardRef = useOutsideClick(() => {
        setCardExpanded(false);
        setExpandedCardId("");
   });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const ResidentialBundles = useMemo(() => { return Bundles.filter(bundle => bundle.type === BundleType.RESIDENTIAL).sort((a,b) => a.deckSize - b.deckSize);}, []);
    const CommercialBundles = useMemo(() => { return Bundles.filter(bundle => bundle.type === BundleType.COMMERCIAL).sort((a,b) => a.deckSize - b.deckSize);}, []);

    const [cardExpanded, setCardExpanded] = useState(false);
    const [expandedCardId, setExpandedCardId] = useState("");

    const [selectedBundle, setSelectedBundle] = useState("");
    const [showContactModal, setShowContactModal] = useState(false);
    const handleShowContactModal = () => setShowContactModal(true);
    const handleCloseContactModal = () => setShowContactModal(false);

    const [disabled, setDisabled] = useState(false);
    const onSubmit = async(data) => {
        const { bundleName, name, email, number, desiredPackage } = data;
        console.log(data);

        try
        {
            // Disable form while submitting
            setDisabled(true);

            // Define template parameters
            const templateParams = {
                bundleName,
                name,
                email,
                number,
                desiredPackage
            };

            // Send email
            await emailjs.send(
                process.env.REACT_APP_EMAILJS_SERVICE_ID,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
                templateParams,
                process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
            );

            alert("Your package request has been sent, thank you for reaching out. A Parish Bundle Buddy will contact you soon!");
        } catch (e)
        {
            console.error(e);
            alert("Uh oh! Something went wrong while trying to send your package request. Please try again.");
        } finally {
            // Re-enable form submission
            setDisabled(false);
            // Reset contact form
            reset();
        }
    }

    const contactModal = (
        <Modal className="contact-modal" show={showContactModal} onHide={handleCloseContactModal}>
            <Modal.Header closeButton>
                <div className='title-row'>
                    <Modal.Title>Fill out this form and a Parish Bundle Buddy will contact you shortly!</Modal.Title>
                    <p id="required">* Indicates a required field</p>
                    { selectedBundle.type != BundleType.CUSTOM_INDICATOR && (
                        <div id="selected" >
                            <p>Selected Package:</p>
                            <p id="selected-bundle-name">{selectedBundle.name}</p>
                        </div>
                    )}
                </div>
            </Modal.Header>
            <Modal.Body>
                <div className='contact-form'>
                    <form 
                        id="contact-form"
                        onSubmit={handleSubmit(onSubmit)}>
                        <input 
                            type='hidden' 
                            name='bundleName'
                            value={selectedBundle.name}
                            {...register('bundleName')}
                        />
                        <div>
                            <p>Name*</p>
                            <input
                                type='text'
                                name='name'
                                {
                                    ...register('name', {
                                        required: {
                                            value: true,
                                            message: 'Please enter your name.',
                                        },
                                        maxLength: {
                                            value: 30,
                                            message: 'Oops! Your name is too long. Try a nickname!'
                                        }
                                    })
                                }
                                placeholder='Name' />
                            {errors.name && (
                                <span className='error-message'>
                                    { errors.name.message }
                                </span>
                            )}
                        </div>
                        <div>
                            <p>Email*</p>
                            <input
                                type='email'
                                name='email'
                                {
                                    ...register('email', {
                                        required: {
                                            value: true,
                                            message: 'Please enter your email address.'
                                        },
                                        pattern: {
                                            value: /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
                                            message: "Please enter a valid email address."
                                        }
                                    })
                                }
                                placeholder='Email' />
                            { errors.email && (
                                <span className='error-message'>
                                    { errors.email.message }
                                </span>
                            )}
                        </div>
                        <div>
                            <p>Number*</p>
                            <input
                                type='number'
                                name='number'
                                {
                                    ...register('number', {
                                        required: {
                                            value: true,
                                            message: 'Please enter your phone number.'
                                        },
                                        pattern: {
                                            value: /^(\+0?1\s?)?((\(\d{3}\))|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}$/,
                                            message: "Please enter a valid phone number."
                                        }
                                    })
                                }
                                placeholder='Phone Number' />
                            { errors.number && (
                                <span className='error-message'>
                                    { errors.number.message }
                                </span>
                            )}
                        </div>
                        { selectedBundle.type === BundleType.CUSTOM_INDICATOR && (
                            <div id="desired-package">
                                <p>Desired Package*</p>
                                <textarea
                                    rows={6}
                                    name='desiredPackage'
                                    {
                                        ...register('desiredPackage', {
                                            required: {
                                                value: true,
                                                message: "Please enter the desired package specs."
                                            }
                                        })
                                    }
                                    placeholder='Desired package specifications' />
                                { errors.desiredPackage && (
                                    <span className='error-message'>
                                        { errors.desiredPackage.message}
                                    </span>
                                )}
                            </div>
                        )}
                        <button className='submit-button' type='submit'>Submit</button>
                    </form>
                </div>
            </Modal.Body>
        </Modal>
    );

    const bundleClicked = (bundle) => {
        setSelectedBundle(bundle);
        handleShowContactModal();
    }

    const handleCardClick = (bundle) => {
        if (!cardExpanded)
        {
            console.log("Expanding selected card.");
            setCardExpanded(true);
            setExpandedCardId(bundle.name);

            var element = document.getElementById(bundle.name);

            var vW = window.innerWidth;
            var middleWidth = vW / 2;
            var vH = window.innerHeight;
            var middleHeight = vH / 2;
            var boundingLeft = element.getBoundingClientRect().left;
            var boundingTop = element.getBoundingClientRect().top;

            if (boundingLeft < middleWidth)
            {
                var calc = (middleWidth - (vW * .28));
                element.style.setProperty("left", (calc.toString() + "px"));
            }
            else if  (boundingLeft > middleWidth)
            {
                var calc = (middleWidth - (vW * .72));
                element.style.setProperty("left", (calc.toString() + "px"));
            }

            if (boundingTop < middleHeight)
            {
                var calc = (middleHeight - (vH * .40));
                element.style.setProperty("top", (calc.toString() + "px"));
            }
            else if (boundingTop > middleHeight)
            {
                var calc = (middleHeight - (vH * .70));
                element.style.setProperty("top", (calc.toString() + "px"));
            }
        }
        else
        {
            console.log("Card already expanded. Skipping.");
        }
    }

    useMemo(() => {InsertCustomBlockBreaks()}, []);
    return (
        <div className="bundles-section">
            {contactModal}
            <div className='welcome-text'>
                <h1>Welcome!</h1>
                <p>Welcome to Parish Tractor in Crestview, Florida. We are your trusted <strong>SCAG Power Equipment Pro Gold</strong> dealer where every new SCAG zero-turn comes with a complimentary Parish Tractor Lifetime Powertrain Warranty! Check out some of our most popular packages below or build your own custom package by clicking any <strong><i>Build Your Own Bundle</i></strong> button. The Parish Bundle Buddies look forward to serving you!</p>
            </div>
            <h1 id="residential">Residential Bundles</h1>
            <div className='bundles-grid'>
                {ResidentialBundles.map((bundle, index) => {
                    if (bundle.type === BundleType.CUSTOM_INDICATOR)
                    {
                        return (
                            <div className='custom-bundle-block' key={"custom bundle at index: " + index}>
                                <Card className='custom-bundle-row'>
                                    <img src={SCAGImage} alt="SCAG logo" className='scag-image' />
                                    <div className='custom-bundle-button-column'>
                                        <p className='custom-bundle-text'>DON'T SEE WHAT YOU'RE LOOKING FOR?</p>
                                        <Button id={index + "_customButton"} className='custom-bundle-button' onClick={() => bundleClicked(bundle)}>BUILD YOUR OWN BUNDLE</Button>
                                    </div>
                                    <img src={StihlImage} alt="Stihl logo" className='stihl-image' />
                                </Card>
                            </div>
                        );
                    }
                    else
                    {
                        return (
                            <Card ref={cardRef} key={bundle.name} id={bundle.name} onClick={() => handleCardClick(bundle)} className={`${cardExpanded && bundle.name === expandedCardId ? 'expanded' : 'not-expanded'}`}>
                                <Card.Body>
                                    <Card.Img alt={bundle.name + " Image"} src={bundle.image} variant='top' />
                                    <Card.Title>{bundle.name}</Card.Title>
                                    <Card.Body>{bundle.specs}</Card.Body>
                                </Card.Body>
                                <p className='close-text' hidden={!cardExpanded && bundle.name != expandedCardId}>Click anywhere outside of bundle to close.</p>
                                <Button className='select-bundle-button' id={bundle.name + "_button"} onClick={() => bundleClicked(bundle)}>SELECT THIS BUNDLE</Button>
                            </Card>
                        );
                    }
                })}
            </div>
            <br className='bundles-break' />
            <h1 id="commercial">Commercial Bundles</h1>
             <div className='bundles-grid'>
                {CommercialBundles.map((bundle, index) => {
                    if (bundle.type === BundleType.CUSTOM_INDICATOR)
                    {
                        return (
                            <div className='custom-bundle-block' key={"custom bundle at index: " + index}>
                                <Card className='custom-bundle-row'>
                                    <img src={SCAGImage} alt="SCAG logo" className='scag-image' />
                                    <div className='custom-bundle-button-column'>
                                        <p className='custom-bundle-text'>DON'T SEE WHAT YOU'RE LOOKING FOR?</p>
                                        <Button id={index + "_customButton"} className='custom-bundle-button' onClick={() => bundleClicked(bundle)}>BUILD YOUR OWN BUNDLE</Button>
                                    </div>
                                    <img src={StihlImage} alt="Stihl logo" className='stihl-image' />
                                </Card>
                            </div>
                        );
                    }
                    else
                    {
                        return (
                            <Card ref={cardRef} key={bundle.name} id={bundle.name} onClick={() => handleCardClick(bundle)} className={`${cardExpanded && bundle.name === expandedCardId ? 'expanded' : ''}`}>
                                <Card.Body>
                                    <Card.Img alt={bundle.name + " Image"} src={bundle.image} variant='top' />
                                    <Card.Title>{bundle.name}</Card.Title>
                                    <Card.Body>{bundle.specs}</Card.Body>
                                </Card.Body>
                                <Button className='select-bundle-button' id={bundle.name + "_button"} onClick={() => bundleClicked(bundle)}>SELECT THIS BUNDLE</Button>
                            </Card>
                        );
                    }
                })}
            </div>
        </div>
    );

    function InsertCustomBlockBreaks() {
        const customBlockIndicator = new BundleInfo(null, "customblock", 0, 0, "", BundleType.CUSTOM_INDICATOR);
        const INDEX_MODIFIER = 5;

        var originalResidentialLength = ResidentialBundles.length;
        var insertionIndex = 4;
        while (insertionIndex <= originalResidentialLength)
        {
            ResidentialBundles.splice(insertionIndex, 0, customBlockIndicator);
            insertionIndex = insertionIndex + INDEX_MODIFIER;
        }

        if (originalResidentialLength <= 4)
        {
            ResidentialBundles.splice(originalResidentialLength, 0, customBlockIndicator);
        }

        var originalCommercialLength = CommercialBundles.length;
        insertionIndex = 4;
        while (insertionIndex <= originalCommercialLength)
        {
            CommercialBundles.splice(insertionIndex, 0, customBlockIndicator);
            insertionIndex = insertionIndex + INDEX_MODIFIER;
        }

        if (originalCommercialLength <= 4)
        {
            CommercialBundles.splice(originalCommercialLength, 0, customBlockIndicator);
        }
    }
}

function useOutsideClick(callback) {
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                callback();
            }
        };

        document.addEventListener('mousedown', handleClickOutside, true);

        return() => {
            document.removeEventListener('mouseDown', handleClickOutside, true);
        };
    }, [callback]);

    return ref;
}