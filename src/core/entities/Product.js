export class Product {
    constructor(id, name, description, price, imageUrl, category, isAvailable = true) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.imageUrl = imageUrl;
        this.category = category;
        this.isAvailable = isAvailable;
    }
}
