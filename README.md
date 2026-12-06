# Inside-Actor — 3호 드라마 대본 연습장

BBC 드라마·시트콤 대본만 모아 둔 개인 학습용 사이트입니다. 검색엔진에는 노출하지 않습니다(`noindex` + `robots.txt`).

- 사이트: https://aenngel.github.io/-Inside-Actor/
- 드라마: https://aenngel.github.io/-Inside-Actor/drama/

## 구조

```
index.html                    3호 허브 (🎬 드라마 · 1호 · 2호로 가는 길)
drama/index.html              드라마 화면 (작품 → 시즌 → 화)
drama/app.js                  화면 코드 — 📌 정리 · 🔤 표현 · ✅ 퀴즈 · 🎬 대본
drama/data/index.json         작품 · 시즌 · 화 목록
<작품>/s<시즌>/e<화>.json       화별 대본 자료 (예: drama/data/staged/s01/e02.json)
assets/gnav.css               상단 통합 바 (📝 메모 · 🏠 · 🎭 드라마)
assets/fixnotes.js            📝 수정 메모
```

## 화면 계층

1. **작품 선택** — 《스테이지드》 · 《셰익스피어 & 해서웨이》 · 《더 페이퍼》 · 《블랙 미러》 · 《오피스》 UK · 《오피스》 US
2. **시즌 선택** — 시즌이 1개인 작품은 시즌 1 아래에 화가 바로 보입니다(한 번 덜 누름). 시즌이 여럿이면 시즌 1 · 시즌 2 · 스페셜 카드가 먼저 나옵니다.
3. **화 선택** — 1화 · 2화 … 순서. 화를 열면 📌 정리 · 🔤 표현 · ✅ 퀴즈 · 🎬 대본 네 탭.

## 자료

| 작품 | 화 | 대사 | 표현 | 퀴즈 |
|---|---|---|---|---|
| 《스테이지드》 | S01E01 Cachu Hwch | 114줄 | 28 | 15 |
| 《스테이지드》 | S01E02 나쁜 짓 | 340줄 | 28 | 15 |
| 《스테이지드》 | S01E03 울음소리 | 275줄 | 26 | 15 |
| 《스테이지드》 | S01E04 Bara Brith | 110줄 | 28 | 14 |
| 《스테이지드》 | S01E05 Ulysses | 140줄 | 28 | 15 |
| 《스테이지드》 | S01E06 The Cookie Jar | 97줄 | 28 | 15 |
| 《셰익스피어 & 해서웨이》 | S01E01 O Brave New World | 429줄 | 28 | 15 |
| 《더 페이퍼》 | S01E01 The Pilot | 234줄 | 22 | 15 |
| 《오피스》 UK | S01E01 Downsize | 382줄 | 25 | 15 |
| 《오피스》 US | S01E01 Pilot | 235줄 | 22 | 15 |


발음 표기는 100% 순수 한글이고 영어는 영국식 RP 기준입니다. 강세는 보라색 밑줄, 장음은 `-`로 표시합니다.

## 새 화를 붙이는 법

1. `drama/data/<작품>/s<시즌>/e<화>.json`을 넣습니다. (예: `drama/data/black-mirror/s01/e01.json`)
2. `drama/data/index.json`의 그 작품 `seasons[].eps`에 `{"id":"<작품>/s01/e01", "code":"S01E01", "ep":1, "path":"<작품>/s01/e01.json", ...}`를 더합니다.
3. 새 작품이면 `works`에 항목을 하나 더하고 `seasons` 배열을 만듭니다. 시즌이 여러 개면 `{"id":"s02","name":"시즌 2",...}`를 추가하면 시즌 선택 화면이 자동으로 생깁니다.
