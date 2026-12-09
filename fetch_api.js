// TODO: Store the API's base URL in a constant
const Base_Url = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(Base_Url)
  .then(function (res) {
    return res.json();
  })
  .then(function (data) {
    console.log(data.books);
  });

// TODO: Rewrite the same request as an async function using async/await
const fetchBooks = async () => {
  const res = await fetch(Base_Url)
  const data = await res.json()
  console.log(data.books);
};
fetchBooks()

// TODO: Fetch a single book by its id and log its title and year using a template literal
const takeOneBook = async () => {
  const res = await fetch(Base_Url)
  const data = await res.json()
  const book = data.books.find(book => book.id === 1)
    console.log(book.title,book.year);
    
};
takeOneBook()


// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
const testWrongBook = async () => {
const res = await fetch(Base_Url + "/books/999")
if (!res.ok) throw new Error("Wrong Book")
  const data = await res.json()
console.log(data);

};
//testWrongBook()


// TODO: Wrap your requests in try...catch and log a friendly error message
const fetchAndCatchErrorMessage = async () => {
  try {
    const res = await fetch(Base_Url + "/books/999")
    if (!res.ok) throw new Error("Book not found!")
      const data = await res.json()
    console.log(data);
    
  } catch (error) {
console.log("Oops, something went wrong:", error.message);
  }
};
//fetchAndCatchErrorMessage()

// TODO: Fetch the authors and the members at the same time using Promise.all()
 const fetchAuthorsAndMembers = async () => {
  const [resAuthors, resMembers] = await Promise.all([fetch(Base_Url), fetch(Base_Url)])
  const authorsData = await resAuthors.json()
  const membersData = await resMembers.json()
  console.log("Authors:",authorsData.authors.length);
  console.log("Members:",membersData.members.length);
   
 };
fetchAuthorsAndMembers()
