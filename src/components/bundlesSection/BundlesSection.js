import { Card, Button } from 'react-bootstrap';
import './BundlesSection.scss';

import { default as CustomBundleBlock } from '../customBundle/CustomBundleBlock';
import { BundleInfo, Bundles, BundleType } from '../../bundles';

const ResidentialBundles = Bundles.filter(bundle => bundle.type === BundleType.RESIDENTIAL).sort((a,b) => a.deckSize - b.deckSize);
const CommercialBundles = Bundles.filter(bundle => bundle.type === BundleType.COMMERCIAL).sort((a,b) => a.deckSize - b.deckSize);


export default function BundlesSection()
{
    InsertCustomBlockBreaks();
    return (
        <div className="bundles-section">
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
                                <Button className='select-bundle-button'>SELECT THIS BUNDLE</Button>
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
                                <Button className='select-bundle-button'>SELECT THIS BUNDLE</Button>
                            </Card>
                        );
                    }
                })}
            </div>
        </div>
    );
}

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