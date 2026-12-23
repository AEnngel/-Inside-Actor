# Inside-Actor — 3호 드라마 대본 연습장

영국·미국 드라마·시트콤 대본만 모아 둔 개인 학습용 사이트입니다. 검색엔진에는 노출하지 않습니다(`noindex` + `robots.txt`).

- 사이트: https://aenngel.github.io/-Inside-Actor/
- 드라마: https://aenngel.github.io/-Inside-Actor/drama/

## 구조

```
index.html                    3호 허브 (🎬 드라마 · 1호 · 2호로 가는 길)
drama/index.html              드라마 화면 (작품 → 시즌 → 화)
drama/app.js                  화면 코드 — 📌 정리 · 🔤 표현 · ✅ 퀴즈 · 🎬 대본
drama/data/index.json         작품 · 시즌 · 화 목록
drama/data/<작품>/s<시즌>/e<화>.json   화별 대본 자료 (예: drama/data/staged/s01/e02.json)
drama/audio/index.json        문장 MP3 목록 ({"voice":"en-GB-SoniaNeural","hashes":{"en":["<해시>", …]}})
drama/audio/en/<해시>.mp3      문장별 원어 MP3 — 파일 이름은 문장 텍스트의 FNV-1a 32bit 해시
assets/gnav.css               상단 통합 바 (📝 메모 · 🏠 · 🎭 드라마)
assets/fixnotes.js            📝 수정 메모
```

## 화면 계층

1. **작품 선택** — 《스테이지드》 · 《셰익스피어 & 해서웨이》 · 《더 페이퍼》 · 《블랙 미러》 · 《오피스》 UK · 《오피스》 US
2. **시즌 선택** — 시즌이 1개인 작품은 시즌 1 아래에 화가 바로 보입니다(한 번 덜 누름). 시즌이 여럿이면 시즌 1 · 시즌 2 · 스페셜 카드가 먼저 나옵니다.
3. **화 선택** — 1화 · 2화 … 순서. 화를 열면 📌 정리 · 🔤 표현 · ✅ 퀴즈 · 🎬 대본 네 탭.

## 자료 (6작품 · 27화)

| 작품 | 시즌 | 코드 | 제목 | 대사 | 표현 | 퀴즈 | 대본 파트 |
|---|---|---|---|---|---|---|---|
| 《스테이지드》 | 시즌 1 | S01E01 | Cachu Hwch | 114줄 | 28 | 15 | 5 |
| 《스테이지드》 | 시즌 1 | S01E02 | 나쁜 짓 | 340줄 | 28 | 15 | 4 |
| 《스테이지드》 | 시즌 1 | S01E03 | 울음소리 | 275줄 | 26 | 15 | 5 |
| 《스테이지드》 | 시즌 1 | S01E04 | Bara Brith | 110줄 | 28 | 14 | 4 |
| 《스테이지드》 | 시즌 1 | S01E05 | Ulysses | 140줄 | 28 | 15 | 4 |
| 《스테이지드》 | 시즌 1 | S01E06 | The Cookie Jar | 97줄 | 28 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E01 | Saddle Up Sheen | 356줄 | 28 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E02 | Long Time, No See | 437줄 | 28 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E03 | The Dirty Mochyns | 351줄 | 28 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E04 | Woofty Doofty, David | 389줄 | 26 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E05 | The Warthog and the Mongoose, Part 1 | 413줄 | 25 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E06 | The Warthog and the Mongoose, Part 2 | 366줄 | 25 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E07 | The Loo Recluse | 585줄 | 34 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02E08 | Until They Get Home | 638줄 | 31 | 15 | 4 |
| 《스테이지드》 | 시즌 2 | S02 SP | Happy New Year | 141줄 | 16 | 15 | 2 |
| 《스테이지드》 | 시즌 3 | S03E01 | Is There a Version? | 535줄 | 34 | 15 | 4 |
| 《셰익스피어 & 해서웨이》 | 시즌 1 | S01E01 | O Brave New World | 429줄 | 28 | 15 | 8 |
| 《셰익스피어 & 해서웨이》 | 시즌 1 | S01E02 | The Chimes at Midnight | 555줄 | 26 | 15 | 13 |
| 《더 페이퍼》 | 시즌 1 | S01E01 | The Pilot | 234줄 | 22 | 15 | 10 |
| 《더 페이퍼》 | 시즌 1 | S01E02 | The Five W's | 356줄 | 24 | 15 | 13 |
| 《블랙 미러》 | 시즌 3 | S03E04 | San Junipero | 622줄 | 28 | 15 | 6 |
| 《블랙 미러》 | 시즌 6 | S06E02 | Loch Henry | 723줄 | 26 | 15 | 7 |
| 《블랙 미러》 | 시즌 7 | S07E03 | Hotel Reverie | 1324줄 | 26 | 15 | 14 |
| 《오피스》 UK | 시즌 1 | S01E01 | Downsize | 382줄 | 25 | 15 | 8 |
| 《오피스》 UK | 시즌 1 | S01E02 | Work Experience | 463줄 | 25 | 15 | 12 |
| 《오피스》 US | 시즌 1 | S01E01 | Pilot | 235줄 | 22 | 15 | 12 |
| 《오피스》 US | 시즌 1 | S01E02 | Diversity Day | 203줄 | 22 | 15 | 12 |

합계 대사 10,813줄 · 표현 715개 · 퀴즈 404문항.

발음은 순수 한글 영국식 RP로 적고, 강세는 해당 음절에 보라색 굵은 밑줄, 장음은 그 음절 뒤에 `-`, v/f/th 소리는 소리 앞에 v/f/th로 표기합니다(예: `v바이올린`, `f푸드`, `th더`, `th댓`).

## 문장 MP3

`drama/app.js`는 문장을 읽을 때 먼저 `drama/audio/en/<해시>.mp3`를 찾고, 없으면 기기 음성(TTS)으로 넘어갑니다. 삼성 인터넷·인앱 브라우저는 기기 TTS를 자주 버리므로 MP3가 있으면 그 기기에서도 소리가 납니다. 대사 문장뿐 아니라 표현 표제어·예문과 명대사도 같은 해시 규칙으로 실어 두었습니다(서로 다른 문장 10,990개).

- 해시: `normalize(문장).trim()`(연속 공백 하나로) UTF-8의 FNV-1a 32bit → 8자리 16진수
- 음성: `en-GB-SoniaNeural` (1호와 같은 음성)

## 새 화를 붙이는 법

1. `drama/data/<작품>/s<시즌>/e<화>.json`을 넣습니다. (예: `drama/data/black_mirror/s01/e01.json`)
2. `drama/data/index.json`의 그 작품 `seasons[].eps`에 `{"id":"<작품>/s01/e01", "code":"S01E01", "ep":1, "path":"<작품>/s01/e01.json", ...}`를 더합니다.
3. 새 작품이면 `works`에 항목을 하나 더하고 `seasons` 배열을 만듭니다. 시즌이 여러 개면 `{"id":"s02","name":"시즌 2",...}`를 추가하면 시즌 선택 화면이 자동으로 생깁니다.
4. 문장 MP3를 붙이려면 `drama/audio/en/`에 파일을 넣고 `drama/audio/index.json`의 `hashes.en`에 해시를 더합니다.
