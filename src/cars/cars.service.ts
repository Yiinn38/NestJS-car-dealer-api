import { Injectable, NotFoundException } from "@nestjs/common";
import { Car, CreateCar, UpdateCar } from "src/core/models/car.entity";

@Injectable()
export class CarsService {
  private cars: Car[] = [
    {
      id: 1,
      name: "Mazda",
      model: 2026,
      description: "6E",
    },
    {
      id: 2,
      name: "Tesla",
      model: 2026,
      description: "Y",
    },
    {
      id: 3,
      name: "Toyota",
      model: 2026,
      description: "Camry",
    },
  ];

  getAllCars(): Car[] {
    return this.cars;
  }

  getCarById(id: number): Car {
    const car = this.cars.find((c) => c.id === id);
    if (!car) throw new NotFoundException(`Car with id ${id} doesnt exist`);
    return car;
  }

  createCar(car: CreateCar): Car {
    const ids = this.cars.map((c) => c.id);
    const nextId = Math.max(...ids) + 1;
    const newCar: Car = {
      id: nextId,
      ...car,
    };

    this.cars.push(newCar);
    return newCar;
  }

  updateCar(id: number, data: UpdateCar): Car {
    const car = this.cars.find(c => c.id === id);

    if(!car) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }

    Object.assign(car, data);

    return car;
  }

  deleteCar(id: number): Car {
    const index = this.cars.findIndex(c => c.id === id);

    if (index === -1) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }

    const deletedCar = this.cars[index];
    this.cars.splice(index, 1);

    return deletedCar;
  }
}
