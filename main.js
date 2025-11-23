const http = require("http");
const { read_file, write_file } = require("./manage/managing");
const opt = {
  "Content-Type": "application/json",
  "Acces-Control-Allow-Orign": "*",
};
const uuid = require("uuid");
const app = http.createServer((req, res) => {
  const reqId = req.url.split("/").pop();
  //                                                             animal

  //get
  if (req.method === "GET" && req.url === "/get_all_animals") {
    try {
      const fileData = read_file("animal.json");
      res.writeHead(200, opt);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  // GETONE
  if (req.method === "GET" && req.url === `/get_one_animal/${reqId}`) {
    try {
      const fileData = read_file("animal.json");
      const foundAnimal = fileData.find((animal) => animal.id === reqId);
      if (!foundAnimal) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "animal not found",
          })
        );
      }
      res.writeHead(200, opt);
      res.end(JSON.stringify(foundAnimal));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //post
  if (req.method === "POST" && req.url === "/add_animal") {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, home, meal, type } = data;
        const fileData = read_file("animal.json");
        fileData.push({
          id: uuid.v4(),
          name,
          home,
          meal,
          type,
        });

        write_file("animal.json", fileData);
        res.writeHead(201, opt);
        res.end(
          JSON.stringify({
            message: "added new animal",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //put
  if (req.method === "PUT" && req.url === `/update_animal/${reqId}`) {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, meal, home, type } = data;
        const fileData = read_file("animal.json");
        const foundAnimal = fileData.find((animal) => animal.id === reqId);
        if (!foundAnimal) {
          res.writeHead(404, opt);
          return res.end(
            JSON.stringify({
              message: "animal not found",
            })
          );
        }
        fileData.forEach((animal) => {
          if (animal.id === reqId) {
            animal.name = name ? name : animal.name;
            animal.home = home ? home : animal.home;
            animal.meal = meal ? meal : animal.meal;
            animal.type = type ? type : animal.type;
          }
        });
        write_file("animal.json", fileData);
        res.writeHead(200, opt);
        res.end(
          JSON.stringify({
            message: "updated animal",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //delete
  if (req.method === "DELETE" && req.url === `/delete_animal/${reqId}`) {
    try {
      const fileData = read_file("animal.json");
      const foundAnimal = fileData.find((animal) => animal.id === reqId);
      if (!foundAnimal) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "animal not found",
          })
        );
      }

      fileData.forEach((animal, index) => {
        if (animal.id === reqId) {
          fileData.splice(index, 1);
        }
      });

      write_file("animal.json", fileData);
      res.writeHead(200, opt);
      return res.end(
        JSON.stringify({
          message: "deleted animal",
        })
      );
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //                                                             car

  //get
  if (req.method === "GET" && req.url === "/get_all_cars") {
    try {
      const fileData = read_file("car.json");
      res.writeHead(200, opt);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  // GETONE
  if (req.method === "GET" && req.url === `/get_one_car/${reqId}`) {
    try {
      const fileData = read_file("car.json");
      const foundcar = fileData.find((car) => car.id === reqId);
      if (!foundcar) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "car not found",
          })
        );
      }
      res.writeHead(200, opt);
      res.end(JSON.stringify(foundcar));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //post
  if (req.method === "POST" && req.url === "/add_car") {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, brand, engine, zeroToHundered, hp, meal, type } = data;
        const fileData = read_file("car.json");
        fileData.push({
          id: uuid.v4(),
          name,
          brand,
          engine,
          meal,
          type,
          zeroToHundered,
          hp,
        });

        write_file("car.json", fileData);
        res.writeHead(201, opt);
        res.end(
          JSON.stringify({
            message: "added new car",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //put
  if (req.method === "PUT" && req.url === `/update_car/${reqId}`) {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, brand, meal, type, engine, hp, zeroToHundered } = data;
        const fileData = read_file("car.json");
        const foundcar = fileData.find((car) => car.id === reqId);
        if (!foundcar) {
          res.writeHead(404, opt);
          return res.end(
            JSON.stringify({
              message: "car not found",
            })
          );
        }
        fileData.forEach((car) => {
          if (car.id === reqId) {
            car.name = name ? name : car.name;
            car.brand = brand ? brand : car.brand;
            car.engine = engine ? engine : car.engine;
            car.hp = hp ? hp : car.hp;
            car.zeroToHundered = zeroToHundered
              ? zeroToHundered
              : car.zeroToHundered;
            car.meal = meal ? meal : car.meal;
            car.type = type ? type : car.type;
          }
        });
        write_file("car.json", fileData);
        res.writeHead(200, opt);
        res.end(
          JSON.stringify({
            message: "updated car",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //delete
  if (req.method === "DELETE" && req.url === `/delete_car/${reqId}`) {
    try {
      const fileData = read_file("car.json");
      const foundcar = fileData.find((car) => car.id === reqId);
      if (!foundcar) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "car not found",
          })
        );
      }

      fileData.forEach((car, index) => {
        if (car.id === reqId) {
          fileData.splice(index, 1);
        }
      });

      write_file("car.json", fileData);
      res.writeHead(200, opt);
      return res.end(
        JSON.stringify({
          message: "deleted car",
        })
      );
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //                                                   fruit

  //get
  if (req.method === "GET" && req.url === "/get_all_fruits") {
    try {
      const fileData = read_file("fruit.json");
      res.writeHead(200, opt);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  // GETONE
  if (req.method === "GET" && req.url === `/get_one_fruit/${reqId}`) {
    try {
      const fileData = read_file("fruit.json");
      const foundfruit = fileData.find((fruit) => fruit.id === reqId);
      if (!foundfruit) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "fruit not found",
          })
        );
      }
      res.writeHead(200, opt);
      res.end(JSON.stringify(foundfruit));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //post
  if (req.method === "POST" && req.url === "/add_fruit") {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, colour, vitamin } = data;
        const fileData = read_file("fruit.json");
        fileData.push({
          id: uuid.v4(),
          name,
          colour,
          vitamin,
        });

        write_file("fruit.json", fileData);
        res.writeHead(201, opt);
        res.end(
          JSON.stringify({
            message: "added new fruit",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //put
  if (req.method === "PUT" && req.url === `/update_fruit/${reqId}`) {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, colour, vitamin } = data;
        const fileData = read_file("fruit.json");
        const foundfruit = fileData.find((fruit) => fruit.id === reqId);
        if (!foundfruit) {
          res.writeHead(404, opt);
          return res.end(
            JSON.stringify({
              message: "fruit not found",
            })
          );
        }
        fileData.forEach((fruit) => {
          if (fruit.id === reqId) {
            fruit.name = name ? name : fruit.name;
            fruit.colour = colour ? colour : fruit.colour;
            fruit.vitamin = vitamin ? vitamin : fruit.vitamin;
          }
        });
        write_file("fruit.json", fileData);
        res.writeHead(200, opt);
        res.end(
          JSON.stringify({
            message: "updated fruit",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //delete
  if (req.method === "DELETE" && req.url === `/delete_fruit/${reqId}`) {
    try {
      const fileData = read_file("fruit.json");
      const foundfruit = fileData.find((fruit) => fruit.id === reqId);
      if (!foundfruit) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "fruit not found",
          })
        );
      }

      fileData.forEach((fruit, index) => {
        if (fruit.id === reqId) {
          fileData.splice(index, 1);
        }
      });

      write_file("fruit.json", fileData);
      res.writeHead(200, opt);
      return res.end(
        JSON.stringify({
          message: "deleted fruit",
        })
      );
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //                                                             laptop

  //get
  if (req.method === "GET" && req.url === "/get_all_laptops") {
    try {
      const fileData = read_file("laptop.json");
      res.writeHead(200, opt);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  // GETONE
  if (req.method === "GET" && req.url === `/get_one_laptop/${reqId}`) {
    try {
      const fileData = read_file("laptop.json");
      const foundlaptop = fileData.find((laptop) => laptop.id === reqId);
      if (!foundlaptop) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "laptop not found",
          })
        );
      }
      res.writeHead(200, opt);
      res.end(JSON.stringify(foundlaptop));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //post
  if (req.method === "POST" && req.url === "/add_laptop") {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, brand, CPU, GPU, ROM, RAM } = data;
        const fileData = read_file("laptop.json");
        fileData.push({
          id: uuid.v4(),
          name,
          brand,
          CPU,
          GPU,
          ROM,
          RAM,
        });

        write_file("laptop.json", fileData);
        res.writeHead(201, opt);
        res.end(
          JSON.stringify({
            message: "added new laptop",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //put
  if (req.method === "PUT" && req.url === `/update_laptop/${reqId}`) {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const { name, brand, CPU, GPU, ROM, RAM } = data;
        const fileData = read_file("laptop.json");
        const foundlaptop = fileData.find((laptop) => laptop.id === reqId);
        if (!foundlaptop) {
          res.writeHead(404, opt);
          return res.end(
            JSON.stringify({
              message: "laptop not found",
            })
          );
        }
        fileData.forEach((laptop) => {
          if (laptop.id === reqId) {
            laptop.name = name ? name : laptop.name;
            laptop.brand = brand ? brand : laptop.brand;
            laptop.CPU = CPU ? CPU : laptop.CPU;
            laptop.GPU = GPU ? GPU : laptop.GPU;
            laptop.ROM = ROM ? ROM : laptop.ROM;
            laptop.RAM = RAM ? RAM : laptop.RAM;
          }
        });
        write_file("laptop.json", fileData);
        res.writeHead(200, opt);
        res.end(
          JSON.stringify({
            message: "updated laptop",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //delete
  if (req.method === "DELETE" && req.url === `/delete_laptop/${reqId}`) {
    try {
      const fileData = read_file("laptop.json");
      const foundlaptop = fileData.find((laptop) => laptop.id === reqId);
      if (!foundlaptop) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "laptop not found",
          })
        );
      }

      fileData.forEach((laptop, index) => {
        if (laptop.id === reqId) {
          fileData.splice(index, 1);
        }
      });

      write_file("laptop.json", fileData);
      res.writeHead(200, opt);
      return res.end(
        JSON.stringify({
          message: "deleted laptop",
        })
      );
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //                                                             military

  //get
  if (req.method === "GET" && req.url === "/get_all_militaries") {
    try {
      const fileData = read_file("military.json");
      res.writeHead(200, opt);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  // GETONE
  if (req.method === "GET" && req.url === `/get_one_military/${reqId}`) {
    try {
      const fileData = read_file("military.json");
      const foundmilitary = fileData.find((military) => military.id === reqId);
      if (!foundmilitary) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "military not found",
          })
        );
      }
      res.writeHead(200, opt);
      res.end(JSON.stringify(foundmilitary));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //post
  if (req.method === "POST" && req.url === "/add_military") {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const {
          country,
          population,
          activepersonnel,
          defenseBudget,
          purchasingPower,
          totalAircraft,
          tankStrength,
          amoredVehicles,
          fleetStrength,
          worldRank,
        } = data;
        const fileData = read_file("military.json");
        fileData.push({
          id: uuid.v4(),
          country,
          population,
          activepersonnel,
          defenseBudget,
          purchasingPower,
          totalAircraft,
          tankStrength,
          amoredVehicles,
          fleetStrength,
          worldRank,
        });

        write_file("military.json", fileData);
        res.writeHead(201, opt);
        res.end(
          JSON.stringify({
            message: "added new military",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //put
  if (req.method === "PUT" && req.url === `/update_military/${reqId}`) {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const {
          country,
          population,
          activepersonnel,
          defenseBudget,
          purchasingPower,
          totalAircraft,
          tankStrength,
          amoredVehicles,
          fleetStrength,
          worldRank,
        } = data;
        const fileData = read_file("military.json");
        const foundmilitary = fileData.find(
          (military) => military.id === reqId
        );
        if (!foundmilitary) {
          res.writeHead(404, opt);
          return res.end(
            JSON.stringify({
              message: "military not found",
            })
          );
        }
        fileData.forEach((military) => {
          if (military.id === reqId) {
            military.country = country ? country : military.country;
            military.population = population ? population : military.population;
            military.activepersonnel = activepersonnel
              ? activepersonnel
              : military.activepersonnel;
            military.defenseBudget = defenseBudget
              ? defenseBudget
              : military.defenseBudget;
            military.purchasingPower = purchasingPower
              ? purchasingPower
              : military.purchasingPower;
            military.totalAircraft = totalAircraft
              ? totalAircraft
              : military.totalAircraft;
            military.tankStrength = tankStrength
              ? tankStrength
              : military.tankStrength;
            military.amoredVehicles = amoredVehicles
              ? amoredVehicles
              : military.amoredVehicles;
            military.fleetStrength = fleetStrength
              ? fleetStrength
              : military.fleetStrength;
            military.worldRank = worldRank ? worldRank : military.worldRank;
          }
        });
        write_file("military.json", fileData);
        res.writeHead(200, opt);
        res.end(
          JSON.stringify({
            message: "updated military",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //delete
  if (req.method === "DELETE" && req.url === `/delete_military/${reqId}`) {
    try {
      const fileData = read_file("military.json");
      const foundmilitary = fileData.find((military) => military.id === reqId);
      if (!foundmilitary) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "military not found",
          })
        );
      }

      fileData.forEach((military, index) => {
        if (military.id === reqId) {
          fileData.splice(index, 1);
        }
      });

      write_file("military.json", fileData);
      res.writeHead(200, opt);
      return res.end(
        JSON.stringify({
          message: "deleted military",
        })
      );
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //                                                             phone

  //get
  if (req.method === "GET" && req.url === "/get_all_phones") {
    try {
      const fileData = read_file("phone.json");
      res.writeHead(200, opt);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  // GETONE
  if (req.method === "GET" && req.url === `/get_one_phone/${reqId}`) {
    try {
      const fileData = read_file("phone.json");
      const foundphone = fileData.find((phone) => phone.id === reqId);
      if (!foundphone) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "phone not found",
          })
        );
      }
      res.writeHead(200, opt);
      res.end(JSON.stringify(foundphone));
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }

  //post
  if (req.method === "POST" && req.url === "/add_phone") {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const {
          name,
          brand,
          country,
          display,
          CPU,
          GPU,
          ROM,
          RAM,
          CAMERA,
          FRONTCAMERA,
          BATTERY,
        } = data;
        const fileData = read_file("phone.json");
        fileData.push({
          id: uuid.v4(),
          name,
          brand,
          country,
          display,
          CPU,
          GPU,
          ROM,
          RAM,
          CAMERA,
          FRONTCAMERA,
          BATTERY,
        });

        write_file("phone.json", fileData);
        res.writeHead(201, opt);
        res.end(
          JSON.stringify({
            message: "added new phone",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //put
  if (req.method === "PUT" && req.url === `/update_phone/${reqId}`) {
    req.on("data", (lion) => {
      try {
        const data = JSON.parse(lion);
        const {
          name,
          brand,
          country,
          display,
          CPU,
          GPU,
          ROM,
          RAM,
          CAMERA,
          FRONTCAMERA,
          BATTERY,
        } = data;
        const fileData = read_file("phone.json");
        const foundphone = fileData.find((phone) => phone.id === reqId);
        if (!foundphone) {
          res.writeHead(404, opt);
          return res.end(
            JSON.stringify({
              message: "phone not found",
            })
          );
        }
        fileData.forEach((phone) => {
          if (phone.id === reqId) {
            phone.name = name ? name : phone.name;
            phone.brand = brand ? brand : phone.brand;
            phone.country = country ? country : phone.country;
            phone.display = display ? display : phone.display;
            phone.CPU = CPU ? CPU : phone.CPU;
            phone.GPU = GPU ? GPU : phone.GPU;
            phone.ROM = ROM ? ROM : phone.ROM;
            phone.RAM = RAM ? RAM : phone.RAM;
            phone.CAMERA = CAMERA ? CAMERA : phone.CAMERA;
            phone.FRONTCAMERA = FRONTCAMERA ? FRONTCAMERA : phone.FRONTCAMERA;
            phone.BATTERY = BATTERY ? BATTERY : phone.BATTERY;
          }
        });
        write_file("phone.json", fileData);
        res.writeHead(200, opt);
        res.end(
          JSON.stringify({
            message: "updated phone",
          })
        );
      } catch (error) {
        res.writeHead(500, opt);
        res.end(
          JSON.stringify({
            message: "error massage",
          })
        );
      }
    });
  }

  //delete
  if (req.method === "DELETE" && req.url === `/delete_phone/${reqId}`) {
    try {
      const fileData = read_file("phone.json");
      const foundphone = fileData.find((phone) => phone.id === reqId);
      if (!foundphone) {
        res.writeHead(404, opt);
        return res.end(
          JSON.stringify({
            message: "phone not found",
          })
        );
      }

      fileData.forEach((phone, index) => {
        if (phone.id === reqId) {
          fileData.splice(index, 1);
        }
      });

      write_file("phone.json", fileData);
      res.writeHead(200, opt);
      return res.end(
        JSON.stringify({
          message: "deleted phone",
        })
      );
    } catch (error) {
      res.writeHead(500, opt);
      res.end(
        JSON.stringify({
          message: "error massage",
        })
      );
    }
  }
});

app.listen(3000, () => {
  console.log("server is running");
});
