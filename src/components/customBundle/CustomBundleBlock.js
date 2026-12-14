import { Card, Button } from 'react-bootstrap';
import './CustomBundleBlock.scss';

import ScagImage from '../../images/scag.png';
import StihlImage from '../../images/stihl.png';

export default function CustomBundleBlock()
{
    return (
        <div className='custom-bundle-block'>
            <Card className='custom-bundle-row'>
                <img src={ScagImage} alt="Scag logo" className='scag-image' />
                <div className='custom-bundle-button-column'>
                    <p className='custom-bundle-text'>DON'T SEE WHAT YOU'RE LOOKING FOR?</p>
                    <Button className='custom-bundle-button'>BUILD YOUR OWN BUNDLE</Button>
                </div>
                <img src={StihlImage} alt="Stihl logo" className='stihl-image' />
            </Card>
        </div>
    );
}