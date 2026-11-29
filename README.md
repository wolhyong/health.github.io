# 건강노트 — health.github.io

근거를 확인해 건강 정보를 정리하는 Jekyll 블로그입니다.
GitHub Pages(기본 빌드)에서 동작하도록 **표준 화이트리스트 플러그인만** 사용합니다.

- 라이브: <https://wolhyong.github.io/health.github.io/>
- 테마: 직접 제작한 커스텀 스킨 (`_layouts`, `_includes`, `assets/css/main.css`)

## 구조

```
_config.yml                  사이트 설정 (제목, 주소, AdSense)
_data/categories.yml         카테고리 정의 (내비게이션·홈·카테고리 페이지가 공유)
_layouts/
  default.html               공통 뼈대
  post.html                  글 레이아웃 (목차·면책·광고·관련 글)
  page.html                  고정 페이지 (소개·개인정보·면책·문의)
  category.html              카테고리 아카이브
_includes/
  head.html                  메타·SEO·폰트·AdSense 스크립트
  header.html / footer.html  헤더·푸터
  post-card.html             글 카드
  ad.html                    AdSense 슬롯 (설정이 비면 아무것도 출력하지 않음)
  disclaimer-box.html        의학 정보 안내 박스
  related-posts.html         같은 카테고리 글
  schema-breadcrumb.html     BreadcrumbList JSON-LD
  reading-time.html          예상 읽기 시간
  icon.html                  인라인 SVG 아이콘
assets/css/main.css          전체 스타일 (프레임워크 없음)
assets/js/main.js            메뉴·필터·목차·표 래퍼·맨 위로
_posts/                      글
category/<slug>/index.html   카테고리 페이지
about.md privacy.md disclaimer.md contact.md
robots.txt 404.html
```

## 글 추가하기

1. `_posts/`에 `YYYY-MM-DD-slug.md` 파일을 만듭니다. slug는 영문 소문자·하이픈을 권장합니다.
2. front matter를 채웁니다.

```yaml
---
title: "글 제목"
description: "검색 결과와 카드에 노출되는 1~2문장 요약"
date: 2026-12-01 09:00:00 +0900
last_modified_at: 2026-12-01      # 수정했을 때만
categories: [영양제]               # _data/categories.yml 의 name 중 하나
tags: [태그1, 태그2]
---
```

3. 본문은 `##`, `###` 제목으로 구조를 잡으면 **목차가 자동으로 생성**됩니다.
4. 표는 마크다운으로 그대로 쓰면 되고, 좁은 화면에서는 자동으로 가로 스크롤됩니다.
5. 끝에 `## 참고자료`를 두고 출처를 남깁니다.

### 카테고리 추가

`_data/categories.yml`에 항목을 추가하고, `category/<slug>/index.html`을 하나 만듭니다.

```yaml
---
layout: category
title: "새 카테고리"
category_name: "새 카테고리"
permalink: /category/new-slug/
description: "카테고리 설명"
---
```

## Google AdSense 켜기

`_config.yml`에서 두 값을 채우면 광고가 표시됩니다.

```yaml
adsense_client: "ca-pub-XXXXXXXXXXXXXXXX"
adsense_slots:
  post_top: "1234567890"
  post_bottom: "1234567890"
  home: "1234567890"
```

- `adsense_client`가 비어 있으면 광고 영역은 **마크업 자체가 출력되지 않습니다.**
- 광고가 켜지면 슬롯에 `min-height`가 잡혀 레이아웃 밀림(CLS)을 줄입니다.
- 광고 단위를 만들지 않았다면 `adsense_slots`를 비워 두세요. 해당 위치에는 광고가 나오지 않습니다.

## SEO

- `jekyll-seo-tag`가 title·description·canonical·Open Graph·**BlogPosting JSON-LD**를 생성합니다.
- `jekyll-sitemap`, `jekyll-feed`가 각각 `sitemap.xml`, `feed.xml`을 만듭니다.
- `_includes/schema-breadcrumb.html`이 BreadcrumbList 구조화 데이터를 추가합니다.
- `robots.txt`가 sitemap 위치를 알려 줍니다.

## 로컬에서 보기

Ruby가 설치되어 있다면:

```bash
bundle install
bundle exec jekyll serve
```

## 캐시 갱신

`_includes/head.html`의 `main.css?v=2`, `_layouts/default.html`의 `main.js?v=2`는 브라우저 캐시를
비우기 위한 버전 값입니다. CSS·JS를 고친 뒤 배포했다면 이 숫자를 하나 올려 주세요.

## 배포

`main` 브랜치에 push하면 GitHub Pages(Deploy from a branch → main / root)가 자동으로 빌드합니다.
빌드 로그는 저장소의 **Actions → pages build and deployment**에서 확인할 수 있습니다.
