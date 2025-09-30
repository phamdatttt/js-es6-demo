function add(a, b) {
  return a + b;
}
console.log(add(2, 3));

const addArrow = (a, b) => a + b;
console.log(addArrow(2, 3));

const person = {
  name: "Đạt",
  sayHello: () => {
    console.log("Xin chào, mình là", this.name);
  }
};
person.sayHello();
