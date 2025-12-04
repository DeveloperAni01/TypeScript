class Animal {
  public name: string;
  protected age: number;

  private species: string;

  constructor(name: string, age: number, species: string) {
    this.name = name;
    this.age = age;
    this.species = species;
  }

  getName(): string {
    return this.name;
  }

  getAge(): number {
    return this.age;
  }

  getSpecies(): string {
    return this.species;
  }
}

class Mammals extends Animal {
  constructor(name: string, age: number, species: string) {
    super(name, age, species);
  }
}

const dog = new Mammals("dog", 12, "mammals");

console.log(dog.getAge());
