interface Vehicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// // class dog
class Car implements Vehicule {
  make: string;
  model: string;
  year: number;
  constructor(make: string, model: string, year: number) {
    ((this.make = make), (this.model = model), (this.year = year));
  }

  start(): void {
    console.log(`${this.make} Engine started.`);
  }
}

// create an instance of Car class

let myCar = new Car("Porshe", "911", 2025);

myCar.start();

console.log("Hello from TS");