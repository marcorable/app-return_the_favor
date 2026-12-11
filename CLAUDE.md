# ReturnTheFavor

사람별로 주고받은 선물·경조사비를 기록해 받은 마음을 잊지 않고 보답하게 돕는 iOS·Android 앱이다. React Native + Expo + TypeScript로 만들고 서버는 없다.

제품 범위와 정책은 `docs/PRD.md`를 따른다.

## 빌드와 테스트

Node.js 22 LTS와 npm 10 이상을 기준으로 한다.

```sh
npm ci

# 타입 검사, lint, 유닛 테스트, 포맷 검사
npm run typecheck
npm run lint
npm test
npm run format:check

# 시뮬레이터·에뮬레이터에서 실행
npm run ios
npm run android
```

- 화면을 바꾸면 iOS Simulator와 Android Emulator 양쪽에서 확인한다.
- GitHub Actions CI는 아직 없다. PR에서는 CodeRabbit과 Codex 리뷰만 돈다.

## 코드 스타일

- 기준은 TypeScript strict(`tsconfig.json`), ESLint(`eslint.config.js`, `expo lint`), Prettier(`.prettierrc.json`)가 강제한다.
- marcorable-squad `fields/`에 아직 Expo 분야가 없어서, lint·포맷 설정은 이 저장소의 것이 원본이다.

## 꼭 지킬 제약

이 저장소는 커밋 이력까지 공개된다.

- MVP 데이터는 `expo-sqlite`로 기기에만 저장한다. 서버와 로그인은 두지 않는다.
- 나중에 Supabase를 붙일 수 있도록 도메인과 로컬 저장소의 경계를 나눈다. 모든 주요 데이터는 클라이언트에서 만든 UUID를 쓴다.
- Expo API로 해결할 수 있는 기능에 Swift·Kotlin 네이티브 구현을 추가하지 않는다.
- 시크릿과 `.env`는 저장소 밖에 둔다. 공개 클라이언트 설정이 필요하면 `.env.example`에 `EXPO_PUBLIC_*` 키를 먼저 적는다.

## 리뷰 기준

- 리뷰는 한국어로 쓴다.
- 사람·주고받은 기록의 추가·수정·삭제에서 데이터가 유실되거나 관계가 끊기는 경로를 우선해서 본다.
- SQLite 외래 키, 트랜잭션, 마이그레이션과 알림 예약 상태가 일관되게 유지되는지 본다.
- iOS와 Android에서 동작이 달라지는 권한·알림·날짜 처리를 확인한다.

## 결정 근거

구조와 기술 선택의 근거는 `docs/adr/`의 ADR에 있다. 결정을 바꾸면 기존 ADR을 고치지 않고 새 ADR로 대체한다.
