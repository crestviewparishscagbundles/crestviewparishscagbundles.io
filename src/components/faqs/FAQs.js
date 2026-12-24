import { Accordion } from 'react-bootstrap'
import './FAQs.scss';

import { FAQ } from '../../data/FAQ_Questions';

export default function FAQs() {
    return (
        <div className="faqs-section">
            <h1 id="residential">Residential Bundles</h1>
            <Accordion>
                {FAQ.map((entry, index) => {
                    return (
                        <Accordion.Item eventKey={index} key={"accordion item: " + index}>
                            <Accordion.Header>{entry.question}</Accordion.Header>
                            <Accordion.Body>{entry.answer}</Accordion.Body>
                        </Accordion.Item>
                    );
                })}
            </Accordion>
        </div>
    );
}