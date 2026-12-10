const Base_Url = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Fetch all books and use filter() to keep only the Fantasy books
const fetchFantasyBooks = async () => {
  const res = await fetch(Base_Url);
  const data = await res.json();
  const fantasyBooks = data.books.filter((book) => book.genre === "Fantasy");
  console.log(fantasyBooks);
};
//fetchFantasyBooks();

// TODO: Use sort() to order the books by rating, highest first
const sortTheBooksByRating = async () => {
  const res = await fetch(Base_Url);
  const data = await res.json();
  const sortBooks = data.books.sort((firstbook, secondbook) => secondbook.rating - firstbook.rating);
  console.log(sortBooks);
  
};
//sortTheBooksByRating()

// TODO: Use find() to get the first book published before 1950
const findTheFirstBookPublishedBefore1950 = async () => {
  const res = await fetch(Base_Url);
  const data = await res.json();
  const findBookBefore1950 = data.books.find((book) => book.year < 1950);
  console.log(findBookBefore1950);
  
};
//findTheFirstBookPublishedBefore1950()


// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
const reduceTheAverageNumberOfPages = async () => {
  const res = await fetch(Base_Url);
  const data = await res.json();
  const totalPages = data.books.reduce((total, book) => total + book.pages, 0)
  const average = totalPages / data.books.length
  console.log(average.toFixed(1));
  
};
//reduceTheAverageNumberOfPages()

// TODO: Fetch the authors and add an authorName property to each book using its authorId
const fetchAuthorsAndAddAuthorName = async () => {
  const res = await fetch(Base_Url);
  const data = await res.json();
  const booksWithAuthors = data.books.map((book) => {
    const author = data.authors.find((a) => a.id === book.authorId);
    return {...book, authorName: author.name };
    
  });
  console.log(booksWithAuthors);
}
fetchAuthorsAndAddAuthorName()





// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
const fetchSingleAuthor = async () => {
  const res = await fetch(Base_Url)
  const data = await res.json()
  const author = data.authors.find((a) => a.id === 6)
  const booksByAuthor = data.books.filter ((book) => book.authorId === author.id)
  console.log(author);
  console.log(booksByAuthor);
  
  
};
//fetchSingleAuthor()

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
const fetchLoansForMember = async () => {
  const res = await fetch(Base_Url)
  const data = await res.json()
  const loans = data.loans.filter((loan) => loan.memberId === 1);
  console.log(loans);
  
};
fetchLoansForMember()