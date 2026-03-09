function sortByYear(book1, book2) {
  if (book1.releaseYear < book2.releaseYear) {
    return -1;
  } else if (book1.releaseYear > book2.releaseYear) {
    return 1;
  } else {
    return 0;
  }
}

const books = [
  { title: "To Kill a Mockingbird", authorName: "Harper Lee", releaseYear: 1960 },
  { title: "1984", authorName: "George Orwell", releaseYear: 1949 },
  { title: "The Great Gatsby", authorName: "F. Scott Fitzgerald", releaseYear: 1925 },
  { title: "The Road", authorName: "Cormac McCarthy", releaseYear: 2006 }
];

const specifiedYear = 1960;

const filteredBooks = books.filter(book => book.releaseYear <= specifiedYear);

filteredBooks.sort(sortByYear);

console.log(filteredBooks);