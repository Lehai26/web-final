/* 페이지: 인기 도서 | Google Books의 평가 참여 수를 기준으로 표시 순서를 정합니다. */
async function loadPopularBooks() {
  const list = document.getElementById("boxoffice");
  const basis = document.getElementById("basis");
  setState(list, "loading", "인기 도서를 불러오는 중입니다.");
  try {
    const data = await fetchBookList("subject:fiction", 40);
    const books = (data.items || []).slice().sort(function(a,b){
      return bookRatingsCount(b) - bookRatingsCount(a) || Number(bookInfo(b).averageRating || 0) - Number(bookInfo(a).averageRating || 0);
    }).slice(0, 10);
    if (basis) basis.textContent = "Google Books 검색 결과 중 평가 참여 수가 많은 순서 · 실제 서점 판매량 순위는 아닙니다.";
    if (books.length === 0) {
      list.innerHTML = "";
      setState(list, "empty", "표시할 도서가 없습니다.");
      return;
    }
    setState(list, "done", "");
    list.innerHTML = books.map(function(book, index){ return renderBookCard(book, index + 1); }).join("");
  } catch (err) {
    list.innerHTML = "";
    setState(list, "error", "인기 도서를 불러오지 못했습니다. (" + err.message + ")");
  }
}
document.addEventListener("DOMContentLoaded", loadPopularBooks);
