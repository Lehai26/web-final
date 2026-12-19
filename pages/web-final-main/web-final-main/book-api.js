
/* 도서 공용 기능: Google Books API 요청과 도서 표시용 도우미 */
const BOOKS_API = "https://www.googleapis.com/books/v1/volumes";

// 샘플 모드에서 보여 줄 가상 도서 12권
const SAMPLE_BOOKS = [
  { id:"sample-001", volumeInfo:{title:"불편한 편의점",authors:["김호연"],publisher:"나무옆의자",publishedDate:"2021.04.20",industryIdentifiers:[{type:"", identifier:"9791161571188"}],description:"서울의 작은 편의점을 배경으로, 그곳에서 일하는 사람들과 손님들이 서로 만나며 일상 속 따뜻한 관계를 만들어 가는 이야기.",categories:["휴먼드라마"],pageCount:268,language:"ko",averageRating:4.3,ratingsCount:4800,imageLinks:{thumbnail:"https://image.yes24.com/goods/99308021/XL"}}},
  { id:"sample-002", volumeInfo:{title:"아몬드",authors:["손원평"],publisher:"창비",publishedDate:"2017.03.31",industryIdentifiers:[{type:"", identifier:"9788936434267"}],description:"감정을 이해하는 데 어려움을 겪는 소년 윤재가 다양한 사람들을 만나면서 타인과 관계를 맺고 성장하는 이야기.",categories:["성장"],pageCount:264,language:"ko",averageRating:4.5,ratingsCount:2200,imageLinks:{thumbnail:"https://image.yes24.com/goods/119700269/XL"}}},
  { id:"sample-003", volumeInfo:{title:"달러구트 꿈 백화점",authors:["이미예"],publisher:"팩토리나인",publishedDate:"2020.07.10",industryIdentifiers:[{type:"", identifier:"9791165341909"}],description:"잠든 사람들만 들어갈 수 있는 신비로운 꿈 백화점에서 다양한 손님들이 꿈을 구매하며 벌어지는 판타지 이야기.",categories:["판타지"],pageCount:300,language:"ko",averageRating:4.0,ratingsCount:2000,imageLinks:{thumbnail:"https://image.yes24.com/goods/91065309/XL"}}},
  { id:"sample-004", volumeInfo:{title:"채식주의자",authors:["한강"],publisher:"창비",publishedDate:"2007.07.30",industryIdentifiers:[{type:"", identifier:"9788936433598"}],description:"어느 날 육식을 거부하기 시작한 영혜와 그녀의 선택으로 변화하는 가족과 주변 사람들의 관계를 그린 이야기.",categories:["심리"],pageCount:276,language:"ko",averageRating:4.6,ratingsCount:2500,imageLinks:{thumbnail:"https://image.yes24.com/goods/108422348/XL"}}},
  { id:"sample-005", volumeInfo:{title:"소년이 온다",authors:["한강"],publisher:"창비",publishedDate:"2014.05.19",industryIdentifiers:[{type:"", identifier:"9788936434120"}],description:"1980년 5월 광주민주화운동을 배경으로, 당시 사건을 겪은 사람들과 남겨진 이들의 기억을 담은 이야기.",categories:["역사"],pageCount:216,language:"ko",averageRating:4.4,ratingsCount:2200,imageLinks:{thumbnail:"https://image.yes24.com/goods/13137546/XL"}}},
  { id:"sample-006", volumeInfo:{title:"작별하지 않는다",authors:["한강"],publisher:"문학동네",publishedDate:"2021.09.27",industryIdentifiers:[{type:"", identifier:"9788954682152"}],description:"제주도의 역사적 비극과 그 기억을 마주하는 두 여성의 이야기를 통해 사랑과 기억, 상실을 다룬 소설.",categories:["역사"],pageCount:332,language:"ko",averageRating:4.8,ratingsCount:4600,imageLinks:{thumbnail:"https://image.yes24.com/goods/103495056/XL"}}},
  { id:"sample-007", volumeInfo:{title:"밝은 밤",authors:["최은영"],publisher:"문학동네",publishedDate:"2021.07.27",industryIdentifiers:[{type:"", identifier:"9788954681179"}],description:"증조할머니부터 손녀까지 네 세대 여성의 삶을 따라가며 가족 간의 사랑과 상처, 연대를 그린 이야기.",categories:["가족"],pageCount:344,language:"ko",averageRating:4.5,ratingsCount:2200,imageLinks:{thumbnail:"https://image.yes24.com/goods/102687133/XL"}}},
  { id:"sample-008", volumeInfo:{title:"천 개의 파랑",authors:["천선란"],publisher:"허블",publishedDate:"2020.08.19",industryIdentifiers:[{type:"", identifier:"9791190090261"}],description:"인간과 로봇, 경주마의 관계를 통해 생명과 공존, 느리게 살아가는 삶의 가치를 생각하게 하는 SF 소설.",categories:["SF"],pageCount:376,language:"ko",averageRating:4.7,ratingsCount:1300,imageLinks:{thumbnail:"https://image.yes24.com/goods/91766653/XL"}}},
  { id:"sample-009", volumeInfo:{title:"지구 끝의 온실",authors:["김초엽"],publisher:"자이언트북스",publishedDate:"2021.08.18",industryIdentifiers:[{type:"", identifier:"9791191824001"}],description:"대재앙 이후 변화한 지구에서 살아남은 사람들과 식물의 비밀을 추적하며 인류의 미래를 그린 SF 소설.",categories:["SF","판타지"],pageCount:392,language:"ko",averageRating:4.5,ratingsCount:1400,imageLinks:{thumbnail:"https://image.yes24.com/goods/103026125/XL"}}},
  { id:"sample-010", volumeInfo:{title:"파과",authors:["구병모"],publisher:"자음과모음",publishedDate:"2013.07.18",industryIdentifiers:[{type:"", identifier:"9788957077740"}],description:"오랫동안 고독하게 살아온 노년의 여성 주인공이 새로운 사람들과 관계를 맺으며 삶의 의미를 돌아보는 이야기.",categories:["스릴러"],pageCount:344,language:"ko",averageRating:4.5,ratingsCount:1000,imageLinks:{thumbnail:"https://image.yes24.com/goods/125761518/XL"}}},
  { id:"sample-011", volumeInfo:{title:"완득이",authors:["김려령"],publisher:"창비",publishedDate:"2008-03-17",industryIdentifiers:[{type:"", identifier:"9788936433635"}],description:"평범하지 않은 가정환경에서 살아가는 청소년 완득이가 주변 사람들과 부딪히며 자신의 삶을 찾아가는 성장 이야기.",categories:["성장"],pageCount:211,language:"ko",averageRating:4.8,ratingsCount:1000,imageLinks:{thumbnail:"https://image.yes24.com/goods/2870072/XL"}}},
  { id:"sample-012", volumeInfo:{title:"우리가 빛의 속도로 갈 수 없다면",authors:["김초엽"],publisher:"허블",publishedDate:"2019.06.24",industryIdentifiers:[{type:"", identifier:"	9791190090018"}],description:"과학기술이 발전한 미래를 배경으로, 서로 다른 환경에서 살아가는 사람들이 사랑과 이별, 소통과 인간다움의 의미를 찾아가는 소설.",categories:["SF","단편"],pageCount:3300,language:"ko",averageRating:4.7,ratingsCount:200,imageLinks:{thumbnail:"https://image.yes24.com/goods/74261416/XL"}}}
];

function fortyPages() {
  return 40;
}

function bookInfo(book) {
  return book && book.volumeInfo ? book.volumeInfo : {};
}

function bookTitle(book) {
  return bookInfo(book).title || "제목 정보 없음";
}

function bookAuthors(book) {
  const authors = bookInfo(book).authors || [];
  return authors.length ? authors.join(", ") : "저자 정보 없음";
}

function bookCover(book) {
  const links = bookInfo(book).imageLinks || {};
  const url = links.thumbnail || links.smallThumbnail || "";
  return url ? url.replace(/^http:/, "https:").replace("&edge=curl", "") : "";
}

function bookRating(book) {
  const value = Number(bookInfo(book).averageRating || 0);
  return value ? value.toFixed(1) : "평점 없음";
}

function bookRatingsCount(book) {
  return Number(bookInfo(book).ratingsCount || 0);
}

// 평가 인원을 네 자리 숫자로 표시
function formatRatingsCount(book) {
  return String(bookRatingsCount(book)).padStart(4, "0");
}

function sampleMode() {
  return new URLSearchParams(location.search).get("sample") === "1";
}

function searchSampleBooks(query) {
  const word = String(query || "").trim().toLowerCase();

  if (!word || word === "subject:fiction") {
    return SAMPLE_BOOKS.slice();
  }

  return SAMPLE_BOOKS.filter(function(book) {
    const info = bookInfo(book);
    const text = [
      info.title,
      (info.authors || []).join(" "),
      info.description,
      (info.categories || []).join(" ")
    ].join(" ").toLowerCase();

    return text.includes(word);
  });
}

// 도서 목록 가져오기
async function fetchBookList(query, maxResults) {
  if (sampleMode()) {
    await new Promise(function(resolve) {
      setTimeout(resolve, 250);
    });

    const books = searchSampleBooks(query).slice(
      0,
      Number(maxResults) || 40
    );

    return {
      totalItems: searchSampleBooks(query).length,
      items: books
    };
  }

  const params = new URLSearchParams();
  params.set("q", query || "subject:fiction");
  params.set("maxResults", String(Math.min(Number(maxResults) || 20, 40)));
  params.set("printType", "books");
  params.set("langRestrict", "ko");
  params.set("orderBy", "relevance");

  if (typeof KEYS !== "undefined" && KEYS.GOOGLE_BOOKS) {
    params.set("key", KEYS.GOOGLE_BOOKS);
  }

  return fetchJSON(BOOKS_API + "?" + params.toString());
}

// 도서 상세 정보 가져오기
async function fetchBookDetail(id) {
  if (sampleMode()) {
    await new Promise(function(resolve) {
      setTimeout(resolve, 200);
    });

    const found = SAMPLE_BOOKS.find(function(book) {
      return book.id === id;
    });

    if (!found) {
      throw new Error("샘플 도서 목록에서 해당 책을 찾을 수 없습니다.");
    }

    return found;
  }

  return fetchJSON(BOOKS_API + "/" + encodeURIComponent(id));
}

// 도서 정렬
function sortBooks(list, sortType) {
  const result = list.slice();

  if (sortType === "title") {
    result.sort(function(a, b) {
      return bookTitle(a).localeCompare(bookTitle(b), "ko");
    });
  } else if (sortType === "newest") {
    result.sort(function(a, b) {
      return String(bookInfo(b).publishedDate || "").localeCompare(
        String(bookInfo(a).publishedDate || "")
      );
    });
  } else if (sortType === "rating") {
    result.sort(function(a, b) {
      return Number(bookInfo(b).averageRating || 0) -
        Number(bookInfo(a).averageRating || 0);
    });
  } else if (sortType === "reviews") {
    result.sort(function(a, b) {
      return bookRatingsCount(b) - bookRatingsCount(a);
    });
  }

  return result;
}

// 도서 카드 만들기
function renderBookCard(book, rank) {
  const info = bookInfo(book);
  const id = String(book.id || "");
  const title = bookTitle(book);
  const cover = bookCover(book);
  const liked = loadLiked().map(String).includes(id);

  const poster = cover
    ? `<img class="poster" src="${escapeHTML(cover)}" alt="${escapeHTML(title)} 표지" loading="lazy">`
    : `<div class="poster-fallback" aria-label="${escapeHTML(title)} 표지 없음">${escapeHTML(title.slice(0,1))}</div>`;

  const rankHTML = rank ? `<span class="rank">${rank}</span>` : "";

  return `<article class="card ${cover ? "" : "no-poster"}">
    <a class="card-link" href="detail.html?id=${encodeURIComponent(id)}">${poster}${rankHTML}
      <span class="badge">${escapeHTML(bookRating(book))}</span>
      <div class="info">
        <h3>${escapeHTML(title)}</h3>
        <p class="author">${escapeHTML(bookAuthors(book))}</p>
        <p class="year">${escapeHTML(info.publishedDate || "출간일 정보 없음")}</p>
      </div>
    </a>
    <button class="like-button ${liked ? "is-liked" : ""}" type="button" data-like-id="${escapeHTML(id)}" aria-pressed="${liked}">${liked ? "♥ 찜함" : "♡ 찜하기"}</button>
  </article>`;
}

// 찜한 도서 수 업데이트
function updateLikeCount() {
  const el = document.getElementById("likeCount");
  if (el) {
    el.textContent = String(loadLiked().length);
  }
}

// 메뉴 이름 업데이트
function updateBookMenu() {
  document.querySelectorAll('#site-header nav a').forEach(function(link) {
    if (link.getAttribute("href") === "boxoffice.html") {
      link.textContent = "인기 도서";
    }

    if (link.getAttribute("href") === "index.html") {
      link.textContent = "도서 목록";
    }
  });

  const englishNotice = document.querySelector('#site-footer p[lang="en"]');

  if (englishNotice) {
    englishNotice.hidden = true;
  }
}

document.addEventListener("DOMContentLoaded", updateBookMenu);
