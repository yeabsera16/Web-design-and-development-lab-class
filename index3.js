/*                                          exercise 1
Create an object with properties: name , age , and grades (an array). Write a function that returns the average of the grades. */
const student = {
    name: "John",
    age: 20,
    grades: [85, 90, 78, 92]
};

function getAverage(grades) {
    const sum = grades.reduce((acc, curr) => acc + curr, 0);
    return sum / grades.length;
}

console.log(getAverage(student.grades));

/*                                          exercise 2
Create a car object with properties: brand , model , year , and a method getInfo() that returns a string like:
"Toyota Corolla (2020)"*/

const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    getInfo() {
        return `${this.brand} ${this.model} (${this.year})`;
    }
};

console.log(car.getInfo());

/*                                          exercise 3

Create an array cart of objects where each object has item and price . 
Write a function totalCart(cart) that returns the total price of all items.*/

const cart = [
    { item: "Apple", price: 1.2 },
    { item: "Banana", price: 0.8 },
    { item: "Orange", price: 1.5 }
];

function totalCart(cart) {
    return cart.reduce((total, product) => total + product.price, 0);
}

console.log(totalCart(cart)); 

/*                              exercise 4
Create a class Person with properties name and age . Add a method introduce() that returns:
"Hi, I'm <name> and I'm <age> years old."*/

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
}

const person = new Person("Alice", 30);
console.log(person.introduce());

/*                              exercise 5
Create a class Rectangle with properties width and height . Add methods:
area() → returns width × height perimeter() → returns 2 × (width + height)*/

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    area() {
        return this.width * this.height;
    }

    perimeter() {
        return 2 * (this.width + this.height);
    }
}

const rectangle = new Rectangle(5, 10);
console.log("Area:", rectangle.area());
console.log("Perimeter:", rectangle.perimeter());

/*                              exercise 6
Create a class BankAccount with properties owner and balance . Add methods:
deposit(amount)→ increases balance
withdraw(amount)→ decreases balance if sufficient funds 
getBalance()→ returns current balance*/

class BankAccount {
    constructor(owner, balance = 0) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
    }

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient funds");
        }
    }

    getBalance() {
        return this.balance;
    }
}

const account = new BankAccount("Bob", 100);
account.deposit(50);
account.withdraw(30);
console.log("Balance:", account.getBalance());

/*                              exercise 7
Create a class Book with title , author , and isAvailable . Create a class Library with methods:
addBook(book) → adds a book
borrowBook(title) → marks a book as not available
returnBook(title) → marks a book as available*/

class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.isAvailable = true;
    }
}

class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    borrowBook(title) {
        const book = this.books.find(b => b.title === title && b.isAvailable);
        if (book) {
            book.isAvailable = false;
            console.log(`You borrowed "${book.title}"`);
        } else {
            console.log(`"${title}" is not available`);
        }
    }

    returnBook(title) {
        const book = this.books.find(b => b.title === title && !b.isAvailable);
        if (book) {
            book.isAvailable = true;
            console.log(`You returned "${book.title}"`);
        } else {
            console.log(`"${title}" was not borrowed`);
        }
    }
}

const book1 = new Book("1984", "George Orwell");
const book2 = new Book("To Kill a Mockingbird", "Harper Lee");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.borrowBook("1984");
library.returnBook("1984");
library.borrowBook("The Great Gatsby");

/*                              exercise 8
Create a base class Animal with a method . Extend it with classes Dog and Cat that override
makeSound() with "Woof" and "Meow"*/

class Animal {
    makeSound() {
        return "Some sound";
    }
}

class Dog extends Animal {
    makeSound() {
        return "Woof";
    }
}

class Cat extends Animal {
    makeSound() {
        return "Meow";
    }
}

const dog = new Dog();
const cat = new Cat();
console.log(dog.makeSound());
console.log(cat.makeSound());

/*                              exercise 9
Create a button in HTML with id "clickBtn".
Write JavaScript that counts how many times the button is clicked and displays the count inside a <p> element.*/
let count = 0;
const button = document.getElementById("clickBtn");
const display = document.createElement("p");
document.body.appendChild(display);

button.addEventListener("click", () => {
    count++;
    display.textContent = `Button clicked ${count} times`;
});

/*                              exercise 10
Create a simple to-do list:
An input field and a button to add tasks.
Display tasks in a list ( <ul> ).
Each task should have a delete button to remove it from the DOM.*/