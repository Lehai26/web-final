

## 영화 plus one 페이지
- 한 줄 소개 : 상영 중 영화와 박스오피스를 한곳에서 보기 위한 사람들
- 만든 사람 : lehai26

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
|한국관광공사_국문 관광정보 서비스_GW |공공데이터포털 | 
https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=8708cfde044119037e409fdca83bcae139df242cb1f2c460d9a6cd4280ea6265&MobileOS=ETC&MobileApp=webfinal&_type=json&contentTypeId=39&lDongRegnCd=30&numOfRows=10&pageNo=1&arrange=Q
|DATA_GO_KR_KEY |공공데이터포털(data.go.kr) |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "lehai26", name: "하이 영화 플러스원" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처
- (API 제공기관, 이용 조건, 이미지 출처)
- 음식점 정보와 사진: 한국관광공사_국문 관광정보 서비스_GW (TourAPI), 공공데이터포털(data.go.kr)
- 별점·리뷰: API에서 제공하지 않아 직접 구현, 브라우저 localStorage에 저장