describe("generic", () => {
  class GenericData<T> {
    value: T;

    constructor(value: T) {
      this.value = value;
    }
  }

  it("should support multiple data type", () => {
    const dataNumber = new GenericData<number>(123);
    console.log(dataNumber.value + 4);

    const dataString = new GenericData<string>("zidane");

    console.log(`hello my name is ${dataString.value}`);
  });

  function create<T>(value: T): T {
    return value;
  }

  it("shoould support by function ", () => {
    const var1 = create<string>("zidane");
    expect(var1).toBe("zidane");
  });

  class Entry<K, V> {
    key: K;
    value: V;
    constructor(key: K, value: V) {
      this.key = key;
      this.value = value;
    }
  }

  class Triple<K, V, T> {
    key: K;
    value: V;
    third: T;
    constructor(key: K, value: V, third: T) {
      this.key = key;
      this.value = value;
      this.third = third;
    }
  }

  it("support more than 1 generic type", () => {
    const var1 = new Entry<number, string>(1, "zidane");
    const var2 = new Triple<string, number, boolean>("niken", 2, true);

    expect(var1.key).toBe(1);
    expect(var1.value).toBe("zidane");
    expect(var2.key).toBe("niken");
    expect(var2.value).toBe(2);
    expect(var2.third).toBe(true);
  });

  class SimpleGeneric<T> {
    private value?: T;

    setValue(value: T) {
      this.value = value;
    }

    getValue() {
      return this.value;
    }
  }

  it("should ", () => {
    const nilai1 = new SimpleGeneric<string>();

    nilai1.setValue("zidane");
    // nilai1.setValue(2);

    console.log(nilai1.getValue());
  });

  interface Employee {
    id: string;
    name: string;
  }

  interface Manager extends Employee {
    totalEmploye: number;
  }

  interface VP extends Manager {
    totalManager: number;
  }

  class EmployeeData<T extends Employee> {
    constructor(employe: T) {}
  }

  it("should support constraint", () => {
    const manager1 = new EmployeeData<Manager>({
      name: "zidane",
      id: "123",
      totalEmploye: 123,
    });
  });

  it("should support array ", () => {
    const array1 = new Array<string>();
    array1.push("zidane");
    array1.push("abbas");

    expect(array1[0]).toBe("zidane");
    expect(array1[1]).toBe("abbas");
  });

  it("should support map", () => {
    const map = new Map<string, string>();
    map.set("name", "zidane");
    map.set("jurusan", "teknik informatika");
    expect(map.get("name")).toBe("zidane");
    expect(map.get("jurusan")).toBe("teknik informatika");
  });

  async function fetchData(value: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      setTimeout(() => {
        if (value == "zidane") {
          resolve(`hello ${value}`);
        } else {
          reject("Not Found");
        }
      }, 1000);
    });
  }

  it("should promise", async () => {
    const result = await fetchData("zidane");
    expect(result).toBe("hello zidane");

    try {
      await fetchData("hallo");
    } catch (error) {
      expect(error).toBe("Not Found");
    }
  });
});
