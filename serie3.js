// ==========================
// Exercice 1
// ==========================

function sayHello() {
  console.log("Hello, welcome to JavaScript!");
}

sayHello();


// ==========================
// Exercice 2
// ==========================

function greet(name) {
  console.log(`Hello ${name}!`);
}

greet("Alice");


// ==========================
// Exercice 3
// ==========================

function add(a, b) {
  return a + b;
}

console.log("La somme est :", add(5, 10));


// ==========================
// Exercice 4
// ==========================

function sumArray(arr) {
  let sum = 0;

  arr.map((element) => {
    sum += element;
  });

  return sum;
}

const numbers = [1, 2, 3, 4, 5];

console.log("Somme du tableau :", sumArray(numbers));


// ==========================
// Exercice 5
// ==========================

const anonymousFunction = function () {
  console.log("Bonjour depuis une fonction anonyme !");
};

anonymousFunction();


// ==========================
// Exercice 6
// ==========================

const prenoms = ["Ali", "Sami", "Amira"];

prenoms.forEach((prenom) => {
  console.log(prenom.toUpperCase());
});


// ==========================
// Exercice 7
// ==========================

const valeurs = [10, 25, 40, 55, 70];

const resultat = valeurs.filter((nombre) => {
  return nombre > 40;
});

console.log("Nombres supérieurs à 40 :", resultat);


// ==========================
// Exercice 8
// ==========================

function saluer(callback) {
  console.log("Bonjour !");
  callback();
}

saluer(() => {
  console.log("Comment ça va ?");
});


// ==========================
// Exercice 9
// ==========================

const direBonjour = () => {
  console.log("Bonjour !");
};

direBonjour();


// ==========================
// Exercice 10
// ==========================

const nombres = [1, 2, 3, 4];

const carres = nombres.map((nombre) => {
  return nombre * nombre;
});

console.log("Carrés des nombres :", carres);