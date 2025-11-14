import { faker } from "@faker-js/faker"

export interface Product {
    sno: number
    image: string
    itemId: string
    specialId: string
    description: string
}

export const generateMockData = (count: number): Product[] => {
    return Array.from({ length: count }, (_, index) => ({
        sno: index + 1,
        image: faker.image.url(),
        itemId: faker.string.alphanumeric(8).toUpperCase(),
        specialId: faker.string.alphanumeric(10).toUpperCase(),
        description: faker.commerce.productDescription(),
    }))
}

