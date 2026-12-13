import SimpleMarquee from '../fancy/blocks/simple-marquee';
import "./CalloutsMarquee.scss";

const marqueeItems = [
    "All new Scag bundles come with a Parish Tractor Crestview Lifetime Powertrain Warranty.",
    "Residentital and commercial bundles available.",
    "Build your own custom bundle.",
    "0% financing available."
]

const MarqueeItem = (calloutText) => {
    return (
        <div className='marquee-item'>
            <p>{calloutText.calloutText}</p>
        </div>
    );
}

export default function CalloutsMarquee() {
    return (
        <SimpleMarquee className='bundles-marquee' repeat={5} direction="left">
            {marqueeItems.map((callout, index) => {
                return (
                    <MarqueeItem key={"callout" + index} calloutText={callout} />
                );
            })}
        </SimpleMarquee>
    );
}