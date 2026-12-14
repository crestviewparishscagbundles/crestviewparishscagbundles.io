
export class BundleInfo {
    constructor (image, name, price, specs, type) {
        this.image = image;
        this.name = name;
        this.price = price;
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
]