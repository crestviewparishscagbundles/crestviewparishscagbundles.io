import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { Card, Button, Modal } from 'react-bootstrap';
import './BundlesSection.scss';

import { default as CustomBundleBlock } from '../customBundle/CustomBundleBlock';
import { BundleInfo, Bundles, BundleType } from '../../bundles';

export default function BundlesSection()
{
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const ResidentialBundles = useMemo(() => { return Bundles.filter(bundle => bundle.type === BundleType.RESIDENTIAL).sort((a,b) => a.deckSize - b.deckSize);}, []);
    const CommercialBundles = useMemo(() => { return Bundles.filter(bundle => bundle.type === BundleType.COMMERCIAL).sort((a,b) => a.deckSize - b.deckSize);}, []);

    const [selectedBundle, setSelectedBundle] = useState("");
    const [showContactModal, setShowContactModal] = useState(false);
    const handleShowContactModal = () => setShowContactModal(true);
    const handleCloseContactModal = () => setShowContactModal(false);

    const contactModal = (
        <Modal className="contact-modal" show={showContactModal} onHide={handleCloseContactModal}>
            <Modal.Header closeButton>
                <div className='title-row'>
                    <Modal.Title>Fill out this form and a Parish Bundle Buddy will contact you shortly!</Modal.Title>
                    <p id="required">* Indicates a required field</p>
                    <div id="selected">
                        <p>Selected Package:</p>
                        <p id="selected-bundle-name">{selectedBundle}</p>
                    </div>
                </div>
            </Modal.Header>
            <Modal.Body>
                <div className='contact-form'>
                    <form id="contact-form">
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
                        <button className='submit-button' type='submit'>Submit</button>
                    </form>
                </div>
            </Modal.Body>
        </Modal>
    );

    const bundleClicked = (bundle) => {
        console.log(bundle);
        setSelectedBundle(bundle.name);
        handleShowContactModal();
    }

    useMemo(() => {InsertCustomBlockBreaks()}, []);
    return (
        <div className="bundles-section">
            {contactModal}
            <h1 id="residential">Residential Bundles</h1>
            <div className='bundles-grid'>
                {ResidentialBundles.map((bundle, index) => {
                    if (bundle.type === BundleType.CUSTOM_INDICATOR)
                    {
                        return (
                            <CustomBundleBlock key={"custom at index: " + index} />
                        );
                    }
                    else
                    {
                        return (
                            <Card key={bundle.name}>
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
            <br className='bundles-break' />
            <h1 id="commercial">Commercial Bundles</h1>
             <div className='bundles-grid'>
                {CommercialBundles.map((bundle, index) => {
                    if (bundle.type === BundleType.CUSTOM_INDICATOR)
                    {
                        return (
                            <CustomBundleBlock key={"custom at index: " + index} />
                        );
                    }
                    else
                    {
                        return (
                            <Card key={bundle.name}>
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