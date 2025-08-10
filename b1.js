"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
let vehicle1 = new Vehicle("Camry", 2020, "Toyota");
let vehicle2 = new Vehicle("Civic", 2022, "Honda");
console.log(`Xe 1: ${vehicle1.name}, Năm: ${vehicle1.year}, Hãng: ${vehicle1.company}`);
console.log(`Xe 2: ${vehicle2.name}, Năm: ${vehicle2.year}, Hãng: ${vehicle2.company}`);
//# sourceMappingURL=b1.js.map