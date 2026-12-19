/* 페이지: 도서 상세 | 주소의 id로 Google Books 도서 한 권을 불러옵니다. */
async function loadDetail() {
  const detail = document.getElementById("detail");
  const id = getParam("id");
  if (!id) {
    setState(detail, "error", "도서 번호가 없습니다. 도서 목록에서 카드를 눌러 들어오세요.");
    return;
  }
  setState(detail, "loading", "도서 정보를 불러오는 중입니다.");
  try {
    const book = await fetchBookDetail(id);
    const info = bookInfo(book);
    const title = bookTitle(book);
    const cover = bookCover(book);
    const image = cover
      ? `<img class="detail-cover" src="${escapeHTML(cover)}" alt="${escapeHTML(title)} 표지">`
      : `<div class="poster-fallback detail-cover-fallback">${escapeHTML(title.slice(0,1))}</div>`;
    const categories = (info.categories || []).join(", ") || "분야 정보 없음";
    const identifiers = info.industryIdentifiers || [];
    const isbn = identifiers.length ? identifiers.map(function(item){ return item.type + ": " + item.identifier; }).join(" / ") : "ISBN 정보 없음";
    setState(detail, "done", "");
    document.title = title + " | 책장 플러스원";
    detail.innerHTML = `${image}<div class="detail-info">
      <p class="eyebrow">BOOK DETAIL</p><h1>${escapeHTML(title)}</h1>
      <p class="detail-author">${escapeHTML(bookAuthors(book))}</p>
      <p class="detail-description">${escapeHTML(info.description || "책 소개가 등록되어 있지 않습니다.")}</p>
      <dl class="book-meta">
        <div><dt>출판사</dt><dd>${escapeHTML(info.publisher || "정보 없음")}</dd></div>
        <div><dt>출간일</dt><dd>${escapeHTML(info.publishedDate || "정보 없음")}</dd></div>
        <div><dt>분야</dt><dd>${escapeHTML(categories)}</dd></div>
        <div><dt>쪽수</dt><dd>${info.pageCount ? Number(info.pageCount).toLocaleString("ko-KR") + "쪽" : "정보 없음"}</dd></div>
        <div><dt>평점</dt><dd>${escapeHTML(bookRating(book))}</dd></div>
        <div><dt>평가 참여</dt><dd>${bookRatingsCount(book).toLocaleString("ko-KR")}명</dd></div>
        <div><dt>ISBN</dt><dd>${escapeHTML(isbn)}</dd></div>
        <div><dt>언어</dt><dd>${escapeHTML(info.language || "정보 없음")}</dd></div>
      </dl>
      ${info.infoLink ? `<p><a class="external-book-link" href="${escapeHTML(info.infoLink)}" target="_blank" rel="noopener noreferrer">Google Books에서 더 보기 ↗</a></p>` : ""}
    </div>`;
  } catch (err) {
    setState(detail, "error", "도서 정보를 불러오지 못했습니다. (" + err.message + ")");
  }
}
document.addEventListener("DOMContentLoaded", loadDetail);
