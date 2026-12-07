
/* 페이지: 도서 목록 | 샘플 도서 목록을 카드로 표시 */

let currentBooks = [];

// 도서 목록 불러오기
async function loadBoard() {
  const board = document.getElementById("board");
  const count = document.getElementById("count");
  const queryInput = document.getElementById("q");
  const sortSelect = document.getElementById("sort");

  const query = queryInput ? queryInput.value.trim() : "";

  setState(board, "loading", "도서 정보를 불러오는 중입니다.");

  try {
    // 샘플 모드에서 도서 목록 가져오기
    const data = await fetchBookList(query || "subject:fiction", 40);

    currentBooks = Array.isArray(data.items) ? data.items : [];

    // 선택한 기준으로 도서 정렬
    currentBooks = sortBooks(
      currentBooks,
      sortSelect ? sortSelect.value : "reviews"
    );

    // 검색 결과 개수 표시
    if (count) {
      count.textContent =
        `검색 결과 ${Number(data.totalItems || currentBooks.length).toLocaleString("ko-KR")}권 중 ${currentBooks.length}권 표시`;
    }

    // 검색 결과가 없는 경우
    if (currentBooks.length === 0) {
      board.innerHTML = "";

      setState(
        board,
        "empty",
        "검색 결과가 없습니다. 다른 제목이나 저자 이름으로 검색해 보세요."
      );

    } else {
      // 도서 카드 표시
      setState(board, "done", "");

      board.innerHTML = currentBooks.map(function(book) {
        return renderBookCard(book);
      }).join("");
    }

    updateLikeCount();

  } catch (err) {
    board.innerHTML = "";

    setState(
      board,
      "error",
      "도서 목록을 불러오지 못했습니다. (" + err.message + ")"
    );
  }
}


// 검색, 정렬, 찜하기 이벤트
function bindBoardEvents() {
  const form = document.getElementById("search-form");
  const sort = document.getElementById("sort");
  const clear = document.getElementById("clear-liked");
  const board = document.getElementById("board");

  // 검색 기능
  if (form) {
    form.addEventListener("submit", function(event) {
      event.preventDefault();
      loadBoard();
    });
  }

  // 정렬 기능
  if (sort) {
    sort.addEventListener("change", function() {
      currentBooks = sortBooks(currentBooks, sort.value);

      board.innerHTML = currentBooks.map(function(book) {
        return renderBookCard(book);
      }).join("");
    });
  }

  // 찜 목록 전체 삭제
  if (clear) {
    clear.addEventListener("click", function() {
      saveLiked([]);
      updateLikeCount();
      loadBoard();
    });
  }

  // 개별 도서 찜하기
  if (board) {
    board.addEventListener("click", function(event) {
      const button = event.target.closest("button[data-like-id]");

      if (!button) return;

      const id = button.getAttribute("data-like-id");

      let liked = loadLiked().map(String);

      if (liked.includes(id)) {
        liked = liked.filter(function(value) {
          return value !== id;
        });
      } else {
        liked.push(id);
      }

      saveLiked(liked);
      updateLikeCount();

      button.classList.toggle(
        "is-liked",
        liked.includes(id)
      );

      button.setAttribute(
        "aria-pressed",
        String(liked.includes(id))
      );

      button.textContent = liked.includes(id)
        ? "♥ 찜함"
        : "♡ 찜하기";
    });
  }
}


// 페이지가 열리면 실행
document.addEventListener("DOMContentLoaded", function() {
  const input = document.getElementById("q");

  // 샘플 모드 자동 적용
  const url = new URL(location.href);

  url.searchParams.set("sample", "1");

  history.replaceState(null, "", url);

  // 기존 검색어 유지
  if (input) {
    input.value = new URLSearchParams(location.search).get("q") || "";
  }

  // 이벤트 연결
  bindBoardEvents();

  // 도서 목록 불러오기
  loadBoard();
});
