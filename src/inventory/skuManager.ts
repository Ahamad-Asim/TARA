export class SKUManager {
    private inventory: { [sku: string]: { quantity: number; name: string } } = {};

    addSKU(sku: string, name: string, quantity: number): void {
        if (this.inventory[sku]) {
            this.inventory[sku].quantity += quantity;
        } else {
            this.inventory[sku] = { name, quantity };
        }
    }

    removeSKU(sku: string, quantity: number): boolean {
        if (this.inventory[sku] && this.inventory[sku].quantity >= quantity) {
            this.inventory[sku].quantity -= quantity;
            if (this.inventory[sku].quantity === 0) {
                delete this.inventory[sku];
            }
            return true;
        }
        return false;
    }

    getInventoryStatus(): { sku: string; name: string; quantity: number }[] {
        return Object.keys(this.inventory).map(sku => ({
            sku,
            name: this.inventory[sku].name,
            quantity: this.inventory[sku].quantity
        }));
    }
}