// 1. Animal class
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

// 2. Mammal class
class Mammal extends Animal {
  constructor(name, age, warmblooded) {
    super(name, age); // call Animal constructor
    this.warmblooded = warmblooded;
  }

  feeds(food) {
    console.log(this.name + " eats " + food);
  }
}

// 3. Dog class
class Dog extends Mammal {
  constructor(name, age, breed) {
    super(name, age, true); // mammals are warmblooded
    this.breed = breed;
  }

  describe() {
    console.log(this.name + " is a " + this.breed + " and is " + this.age + " years old.");
  }
}

// 4. Bird class
class Bird extends Animal {
  constructor(name, age, wingspan) {
    super(name, age);
    this.wingspan = wingspan;
  }

  hatchEggs(days) {
    console.log(this.name + " takes about " + days + " days to hatch eggs.");
  }
}

// 5. Parrot class
class Parrot extends Bird {
  constructor(name, age, wingspan, canTalk) {
    super(name, age, wingspan);
    this.canTalk = canTalk;
  }

  speaks(words) {
    if (this.canTalk) {
      console.log(this.name + " says: " + words);
    } else {
      console.log(this.name + " cannot talk.");
    }
  }
}

// 6. Create some Dogs and Parrots
let dog1 = new Dog("Buddy", 3, "Labrador");
let dog2 = new Dog("Max", 5, "German Shepherd");

let parrot1 = new Parrot("Polly", 2, "30cm", true);
let parrot2 = new Parrot("Kiwi", 1, "25cm", false);

// Call their functions
dog1.feeds("meat");
dog1.describe();

dog2.feeds("bones");
dog2.describe();

parrot1.hatchEggs(21);
parrot1.speaks("Hello!");

parrot2.hatchEggs(18);
parrot2.speaks("I want a cracker!");

// 7. Home class
class Home {
  constructor() {
    this.pets = [];
  }

  addPet(pet) {
    this.pets.push(pet);
  }

  listPets() {
    console.log("Pets in the home:");
    for (let i = 0; i < this.pets.length; i++) {
      console.log(this.pets[i].name + " (" + this.pets[i].constructor.name + ")");
    }
  }
}

// Put pets in the home
let myHome = new Home();
myHome.addPet(dog1);
myHome.addPet(dog2);
myHome.addPet(parrot1);
myHome.addPet(parrot2);

myHome.listPets();
