/*                                          exercise 1
Write a regular function calculateDiscount that takes price and discountPercent (e.g., 20 for 20%)
and returns the discounted price. Create an arrow function formatprice that takes a price and returns it as a string like "$X.XX".
Use an anonymous function to log the result of calculateDiscount(100, 25) through formatprice.*/
function calculateDiscount(price, discountPercent) {
    return price - (price * discountPercent / 100);
}

const formatPrice = price => `$${price.toFixed(2)}`;

(function() {
    const discounted = calculateDiscount(100, 25);
    console.log(formatPrice(discounted));
})();

/*                                           exercise 2
Create an arrow function createCounter that returns a function. 
The returned function should increment a counter (starting at 0) each time it's called. 
Use a callback to log the counter value after calling it 3 times. Test it.*/

const createCounter = () => {
    let count = 0;
    return () => ++count;
};

const counter = createCounter();

const logCounter = (value) => {
    console.log(`Counter value: ${value}`);
};

let value;
for (let i = 0; i < 3; i++) {
    value = counter();
}
logCounter(value);

/*                                            exercise 3
Create an array of 5 favorite books. Use splice to replace the second book with a new one and push to add another. 
Use forEach to log each book with its index (e.g., "1: BookName").
Example Output: 1: Book1, 2: NewBook, ..., 6: LastBook*/

const books = ["1984", "Brave New World", "The Hobbit", "Dune", "To Kill a Mockingbird"];
books.splice(1, 1, "The Catcher in the Rye"); // Replace second book
books.push("Sapiens"); // Add another book

books.forEach((book, idx) => {
    console.log(`${idx + 1}: ${book}`);
});

/*                                            exercise 4
Write a function that takes an array of numbers, uses slice to get the last three elements, and calculates their product using a loop. Log the product. Test with [2, 4, 6, 8, 10].
Example Output: 480 (6 * 8 * 10)*/

function productOfLastThree(arr) {
    const lastThree = arr.slice(-3);
    let product = 1;
    for (let num of lastThree) {
        product *= num;
    }
    return product;
}

const numbers = [2, 4, 6, 8, 10];
console.log(productOfLastThree(numbers));

/*                                            exercise 5
Create an object for a movie with title , year , genres (array), and a method info returning 
"Title (Year): Genres". Update the year and add a director property.Call info.
Example Output: Movie (2023): Action, Drama*/

const movie = {
    title: "Inception",
    year: 2010,
    genres: ["Action", "Sci-Fi"],
    info() {
        return `${this.title} (${this.year}): ${this.genres.join(', ')}`;
    }
};

movie.year = 2012; // Update year
movie.director = "Christopher Nolan"; // Add director

console.log(movie.info());

/*                                            exercise 6
Create a playlist object with a songs array and a method addSong that pushes a song and logs the updated array.
 Call addSong twice and use Object.keys to log all properties.
Example Output: ['Song1', 'Song2'], { songs: [...] }*/

const playlist = {
    songs: [],
    addSong(song) {
        this.songs.push(song);
        console.log(this.songs);
    }
};

playlist.addSong("Song1");
playlist.addSong("Song2");

console.log(Object.keys(playlist));

/*                                            exercise 7
Define a class Vehicle with type and speed properties and a method move returning "Type moves at Speed mph". 
Create a constructor Bicycle with the same properties/method. Create one instance of each and call move .
Example Output: Car moves at 60 mph, Bicycle moves at 15 mph*/

class Vehicle {
    constructor(type, speed) {
        this.type = type;
        this.speed = speed;
    }

    move() {
        return `${this.type} moves at ${this.speed} mph`;
    }
}

class Bicycle extends Vehicle {
    constructor(type, speed) {
        super(type, speed);
    }
}

const car = new Vehicle("Car", 60);
const bike = new Bicycle("Bicycle", 15);

console.log(car.move());
console.log(bike.move());

/*                                            exercise 8
Create a class Pet with name and type , and a method describe returning "Name is a Type". Extend it to Dog with breed and override describe to include breed. Create a Dog instance and call describe .
Example Output: Rover is a Dog, breed: Labrador*/

class Pet {
    constructor(name, type) {
        this.name = name;
        this.type = type;
    }

    describe() {
        return `${this.name} is a ${this.type}`;
    }
}

class Dog extends Pet {
    constructor(name, breed) {
        super(name, "Dog");
        this.breed = breed;
    }

    describe() {
        return `${this.name} is a ${this.type}, breed: ${this.breed}`;
    }
}

const myDog = new Dog("Rover", "Labrador");
console.log(myDog.describe());

/*                                            exercise 9
In dom-manipulation.html , add an event listener to #myButton that toggles the display style of #text between 'none' and 'block'. Log the current display state after each click.
Expected Result: Paragraph hides/shows on click, logs 'none' or 'block'.*/
/*                                            exercise 10 
Create an employee directory:
Define a class Employee with name , role , and a method introduce returning "Name, Role".
Create a constructor Department  with an array (empty initially).
Add a prototype method addEmployee to Department  that pushes an Employee instance.
Write an arrow function listRoles that takes a Department instance and returns an array of all employee roles.
Use an anonymous function with foreach to log each employee's introduce result.
Create a Department, add 3 Employees (e.g., "Alice, Manager", "Bob, Developer", "Eve, Designer").
Log all roles using ListRoles.
Example Output:
Alice, Manager
Bob, Developer
Eve, Designer
['Manager', 'Developer', 'Designer']*/