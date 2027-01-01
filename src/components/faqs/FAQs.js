import { Accordion } from 'react-bootstrap'
import DOMPurify from 'dompurify'
import './FAQs.scss';

import { FAQ } from '../../data/FAQ_Questions';

export default function FAQs() {
    return (
        <div className="faqs-section">
            <h1 id="residential">FAQs</h1>
            <Accordion>
                {FAQ.map((entry, index) => {
                    return (
                        <Accordion.Item eventKey={index} key={"accordion item: " + index}>
                            <Accordion.Header>{entry.question}</Accordion.Header>
                            <Accordion.Body dangerouslySetInnerHTML={{__html: DOMPurify.sanitize(entry.answer)}}></Accordion.Body>
                        </Accordion.Item>
                    );
                })}
            </Accordion>
        </div>
    );
}