/*class Car {
  #brand;
  #model;
  #speed = 0;
  isTrunkOpen = false;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
  }

  displayInfo() {
    const trunkStatus = this.isTrunkOpen ? "open" : "closed";

    console.log(
      `${this.#brand}, ${this.#model}, speed: ${
        this.#speed
      } km,Trunk: ${trunkStatus}`
    );
  }

  go() {
    if (!this.isTrunkOpen) {
      this.#speed += 5;
    }

    if (this.#speed > 200) {
      this.#speed = 200;
    }
  }

  break() {
    this.#speed -= 5;

    if (this.#speed < 0) {
      this.#speed = 0;
    }
  }

  openTrunk() {
    if (this.#speed === 0) {
      this.isTrunkOpen = true;
    }
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

class RaceCar extends Car {
  accelerator;

  constructor(carDetails) {
    super(carDetails);
    this.acceleration = carDetails.acceleration;
  }

  go() {
    this.speed += this.acceleration;

    if (this.speed > 300) {
      this.speed = 300;
    }
  }

  openTrunk() {
    console.log("Race cars do not have a trunk");
  }

  closeTrunk() {
    console.log("Race cars do not have a trunk");
  }
}

const car1 = new Car({
  brand: "toyota",
  model: "corolla",
});
const car2 = new Car({
  brand: "Tesla",
  model: "Model3",
});

const raceCar = new RaceCar({
  brand: "Mclaren",
  model: "F1",
  acceleration: 20,
});
console.log(car1);
console.log(car2);

car1.displayInfo();
car1.go();
car1.go();
car1.go();
car1.break();
car1.displayInfo();

car1.openTrunk();
car1.displayInfo();

car2.displayInfo();
car2.go();
car2.break();
car2.break();
car2.displayInfo;

car2.openTrunk();
car2.go();

car2.displayInfo();

raceCar.go();
raceCar.go();
raceCar.go();
raceCar.displayInfo();
raceCar.openTrunk();
raceCar.displayInfo();
raceCar.break();
raceCar.displayInfo();
*/
