const Base_Url = "https://matthew-dean-brown.github.io/lifechoices_api/";
const today = new Date("2026-12-01");


async function buildArrays() {
  const res = await fetch(Base_Url);
  const data = await res.json();
  const books = data.books;
  const members = data.members;
  const loans = data.loans;

  // TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
  const titleAndGenre = [];
  books.forEach((book) => {
    titleAndGenre.push({ title: book.title, genre: book.genre });
  });
  console.log("Title + Genre:", titleAndGenre);

  // TODO: Use map() to build an array of member full names
  const memberFullNames = members.map((member) => {
    return member.firstName + " " + member.lastName;
  });
  console.log("Member full names:", memberFullNames);

  // TODO: Build an array of all the genres, with no duplicates
  const allGenres = [...new Set(books.map((book) => book.genre))];
  console.log("All genres:", allGenres);

  // TODO: Build an array of the books that are out of stock (available is 0)
  const outOfStock = books.filter((book) => book.available === 0);
  console.log("Out of stock:", outOfStock);

  // TODO: Build an array of overdue loans: not yet returned and due before today
  const overdueLoans = loans.filter((loan) => {
    return loan.returned === null && new Date(loan.due) < today;
  });
  console.log("Overdue loans:", overdueLoans);

  // TODO: Combine the members and loans to build an array of { name, totalLoans } objects
  const memberLoanCounts = members.map((member) => {
    const name = member.firstName + " " + member.lastName;
    const totalLoans = loans.filter((loan) => loan.memberId === member.id,).length;
    return { name: name, totalLoans: totalLoans };
  });
  console.log("Member loan counts:", memberLoanCounts);
// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page
 const genreListHTML = `<ul>${allGenres.map((genre) => `<li>${genre}</li>`).join("")}</ul>`;
 document.getElementById("genreList").innerHTML = genreListHTML;
}
buildArrays();


