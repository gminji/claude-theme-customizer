# Claude Code 테마 커스터마이저

**[English](README.md) · [日本語](README.ja.md)**

색상 피커로 [Claude Code](https://docs.anthropic.com/en/docs/claude-code) 커스텀 테마를 구성하고 JSON 파일로 다운로드하는 정적 웹 도구입니다. 가입 필요 없음.

**Live:** https://gminji.github.io/claude-theme-customizer/

---

## 기능

원하는 토큰 그룹만 펼쳐 색을 지정하면, 변경한 토큰만 JSON에 남습니다:

| 그룹 | 제어 대상 |
|---|---|
| **텍스트 & 강조** | 브랜드 강조색, 본문 / 보조 텍스트, 자동완성 하이라이트, 다이얼로그 테두리, 메모리 인디케이터 |
| **상태** | 성공 / 에러 / 경고 / 머지된 PR 색상 |
| **입력 & 모드** | 입력창 테두리, 플랜 모드, 편집 자동 수락, `!` 셸 입력, IDE 인디케이터, 패스트 모드 |
| **Diff** | 추가 / 삭제 라인 배경 + 단어 단위 하이라이트 |
| **전체화면 배경** | 메시지, 트랜스크립트, 호버, 선택 배경 |
| **사용량 미터 & 라벨** | rate-limit 채움 / 비움, "You" / "Claude" 라벨 |
| **Shimmer 쌍** | 강조 토큰과 짝을 이루는 애니메이션 밝은색 |
| **서브에이전트 색상** | 서브에이전트 8종 색상 |
| **레인보우** | ultrathink / ultraplan 용 7색 그라데이션 + 시머 |

**색상 형식:** `#rrggbb` · `#rgb` · `rgb(r,g,b)` · `ansi:<name>` · `ansi256(n)`

**베이스:** `dark` · `light`

**UI 언어:** English · 한국어 · 日本語

---

## 사용법

1. 사이트에 접속합니다
2. **이름:** 테마 이름을 입력합니다
3. **베이스:** `dark` 또는 `light` 중 선택합니다
4. **토큰:** 컬러 스와치를 클릭하거나 지원 형식의 값을 붙여 넣습니다
5. **다운로드:** 다운로드 버튼으로 JSON 을 저장합니다

### 다운로드 후

```bash
# 1. 다운로드한 파일을 Claude Code 테마 디렉터리로 이동
mv ~/Downloads/my-theme.json ~/.claude/themes/

# 2. Claude Code 에서 테마 선택
/theme
```

> Claude Code v2.1.118 이상에서 동작합니다.

---

## 기술 스택

- Vanilla HTML, CSS, ES Modules — 프레임워크 없음
- 빌드 단계 없음, 의존성 없음
- 100% 클라이언트 사이드 — 데이터가 브라우저 밖으로 나가지 않음
- [GitHub Pages](https://pages.github.com/) 로 배포

---

## 로컬 개발

ES 모듈은 HTTP 오리진이 필요합니다. `file://` 로는 동작하지 않습니다.

```bash
python -m http.server 8080
# 또는
npx serve .
```

브라우저에서 <http://localhost:8080> 접속.

```text
index.html   페이지 골격
styles.css   레이아웃, 다크 테마, 반응형 그리드
app.js       상태, JSON 빌드, 검증, 다운로드 / 복사
tokens.js    토큰 정의 (단일 진실 공급원)
i18n.js      번역과 언어 스위처
```

---

## 라이선스

MIT
