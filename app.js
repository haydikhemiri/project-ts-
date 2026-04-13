"use strict";
// // class dog
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        ((this.make = make), (this.model = model), (this.year = year));
    }
    start() {
        console.log(`${this.make} Engine started.`);
    }
}
// create an instance of Car class
let myCar = new Car("Porshe", "911", 2025);
myCar.start();
console.log("Hello from TS");
