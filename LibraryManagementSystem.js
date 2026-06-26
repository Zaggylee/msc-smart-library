
// Simplified Library Management System in JavaScript
// Demonstrates:
// - Classes
// - Inheritance
// - Encapsulation
// - Factory Pattern
// - Singleton Pattern
// - Observer-style notifications


// Abstract User class
class User {
  constructor(id, name) {
    if (this.constructor === User) {
      throw new Error("User is an abstract class");
    }

    this.id = id;
    this.name = name;
    this.borrowedBooks = [];
  }

  getRole() {
    throw new Error("Method must be implemented");
  }

  borrowBook(book) {
    this.borrowedBooks.push(book);
  }

  returnBook(book) {
    this.borrowedBooks =
      this.borrowedBooks.filter(item => item !== book);
  }

  notify(message) {
    console.log(`${this.name}: ${message}`);
  }

  viewBorrowedBooks() {
    console.log(`${this.name}'s borrowed books:`);

    this.borrowedBooks.forEach(book => {
      console.log(`- ${book.title}`);
    });
  }
}


// Student class
class Student extends User {
  getRole() {
    return "Student";
  }
}


// Teacher class
class Teacher extends User {
  getRole() {
    return "Teacher";
  }
}


// Factory Pattern
class UserFactory {

  static createUser(type, id, name) {

    if (type.toLowerCase() === "student") {
      return new Student(id, name);
    }

    if (type.toLowerCase() === "teacher") {
      return new Teacher(id, name);
    }

    throw new Error("Invalid user type");
  }
}


// Book class
class Book {

  constructor(title) {
    this.title = title;
    this.available = true;
  }
}


// Borrow Transaction
class BorrowTransaction {

  constructor(user, book) {
    this.user = user;
    this.book = book;
    this.overdue = false;
  }

  markOverdue() {
    this.overdue = true;
    this.user.notify(
      `Your book "${this.book.title}" is overdue`
    );
  }
}


// Singleton Pattern
class LibrarySystem {

  constructor() {

    if (LibrarySystem.instance) {
      return LibrarySystem.instance;
    }

    this.users = [];
    this.books = [];

    LibrarySystem.instance = this;
  }


  addUser(user) {
    this.users.push(user);
  }


  addBook(book) {
    this.books.push(book);
  }


  borrowBook(user, book) {

    if (book.available) {

      book.available = false;

      user.borrowBook(book);

      console.log(
        `${user.name} borrowed ${book.title}`
      );

      return new BorrowTransaction(user, book);

    }

    console.log("Book is not available");
  }


  returnBook(user, book) {

    user.returnBook(book);

    book.available = true;

    console.log(
      `${user.name} returned ${book.title}`
    );
  }
}


// Example usage

const library = new LibrarySystem();

const student =
  UserFactory.createUser(
    "student",
    1,
    "Chiamaka"
  );

const teacher =
  UserFactory.createUser(
    "teacher",
    2,
    "John"
  );


const book =
  new Book("Object Oriented Programming");


library.addUser(student);
library.addUser(teacher);

library.addBook(book);


const transaction =
  library.borrowBook(student, book);


student.viewBorrowedBooks();


transaction.markOverdue();


library.returnBook(student, book);
