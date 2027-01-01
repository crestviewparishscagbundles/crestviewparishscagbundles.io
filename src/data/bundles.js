
export class BundleInfo {
    constructor (image, name, price, deckSize, specs, type) {
        this.image = image;
        this.name = name;
        this.price = price;
        this.deckSize = deckSize
        this.specs = specs;
        this.type = type;
    }
}

export const BundleType = Object.freeze({
    RESIDENTIAL: 0,
    COMMERCIAL: 1,
    CUSTOM_INDICATOR: 2
});

export const Bundles = [
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 1",
        14377,
        54,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 2",
        14377,
        54,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 3",
        14377,
        52,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 4",
        14377,
        52,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 5",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 6",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 7",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 8",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 9",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 10",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 11",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 12",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 13",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle 14",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.RESIDENTIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle c1",
        14377,
        56,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.COMMERCIAL
    ),
    new BundleInfo (
        require("../bundleImages/Bundle1.jpg"),
        "Bundle c2",
        14377,
        52,
        "Contains a 52” SCAG Standing Mower with Stihl Weedwacker, Stihl Hedge Trimmer, Stihl Chainsaw, and Stihl Blower. Payments as low as $100/month.",
        BundleType.COMMERCIAL
    ),
]