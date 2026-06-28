
function Vehicle(name, brand, speed) {
    this.name = name;
    this.brand = brand;
    this.speed = speed;
    this.isRunning = false;
}

Vehicle.prototype.displayInfo = function () {
    console.log(`
Name: ${this.name}
Brand: ${this.brand}
Speed: ${this.speed}
Running: ${this.isRunning}
`);
};




function Car( brand,name, fuelType, speed,) {
    Vehicle.call(this, name, brand, speed);
    this.fuelType = fuelType;
}

Car.prototype = Object.create(Vehicle.prototype);


Car.prototype.refuel = function () {
    console.log(`${this.name} is being refueled (${this.fuelType}).`);
};

Car.prototype.displayInfo = function () {
    Vehicle.prototype.displayInfo.call(this);
    console.log(`Fuel Type: ${this.fuelType}`);
};





function Bike(name, brand, speed, helmetRequired) {
    Vehicle.call(this, name, brand, speed);
    this.helmetRequired = helmetRequired;
}

Bike.prototype = Object.create(Vehicle.prototype);


Bike.prototype.doWheelie = function () {
    console.log(`${this.name} performs a wheelie!`);
};






Vehicle.prototype.start = function () {
    this.isRunning = true;
    console.log(`${this.name} has started.`);
};

Vehicle.prototype.stop = function () {
    this.isRunning = false;
    console.log(`${this.name} has stopped.`);
};

Vehicle.prototype.accelerate = function (increase) {
    this.speed += increase;
    console.log(`${this.name} moving at ${this.speed} .`);
};




const tesla = new Car("Model S", "Tesla", 180, "Electric");

const yamaha = new Bike("R15", "Yamaha", 120, true);




tesla.start();
tesla.accelerate(20);
tesla.refuel();
tesla.displayInfo();

console.log("----------------------");

yamaha.start();
yamaha.doWheelie();
yamaha.displayInfo();
