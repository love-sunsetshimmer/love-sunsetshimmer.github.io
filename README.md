# Sunset Shimmer

love-sunsetshimmer의 논문과 경력을 소개하는 사이트입니다. [GitHub Pages](https://love-sunsetshimmer.github.io/)

## 논문 추가와 삭제

GitHub에서 펜 아이콘을 눌러 [publications.bib](publications.bib)를 편집합니다. 추가할 논문의 BibTeX 항목을 붙여넣고, 삭제할 항목은 `@...`부터 닫는 괄호까지 지운 뒤 커밋합니다. 목록은 파일에 적힌 순서대로 표시됩니다.

```bibtex
@inproceedings{unique-key,
  title     = {논문 제목},
  author    = {첫 번째 저자 and 두 번째 저자},
  booktitle = {학회 이름},
  url       = {https://example.org/paper}
}
```

저널 논문은 `@article`의 `journal`에 저널명을 적습니다. 링크는 `url` 또는 `doi`에 적으면 제목에 연결됩니다.

## 프로필과 경력

사이트 이름과 계정은 `_config.yml`, About의 소개 문장은 `index.html`에서 편집합니다. 경력은 `_data/experience.yml`에 추가합니다.

```yaml
- organization: 소속 이름
  role: 맡은 역할
  period: 근무 기간
  description: 담당한 일
```

## 빌드와 GitHub Pages

로컬에서 Ruby와 Bundler로 실행합니다.

```sh
bundle install
bundle exec jekyll serve
```

미리보기는 `http://localhost:4000`에서 열립니다. 배포용 폴더를 다시 만들 때는 `bundle exec jekyll build --safe --destination dist`를 실행합니다.

빌드된 사이트를 `docs/` 폴더로 올리는 경우 **Settings → Pages**에서 **Deploy from a branch**를 선택하고 발행 브랜치와 **/docs**를 지정합니다. [GitHub의 발행 위치 설정 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 디자인과 이미지

- **목차**는 Jaehyeong Jo의 페이지에 있는 About, Publications, Work Experience 순서를 따릅니다. [원본 홈페이지](https://harryjo97.github.io/)
- **레이아웃**은 Nabhel의 이력서 템플릿을 웹용으로 각색했습니다. 원본의 두 단, 원형 프로필, 세로 구분선과 하단 그라데이션을 적용했습니다. [Figma 원본](https://www.figma.com/community/file/1325426963172673273/resume-template-for-product-designers-ux-ui) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **프로필**에는 계정의 공개 GitHub 아바타를 사용했습니다. [GitHub 프로필](https://github.com/love-sunsetshimmer)
- **글꼴**은 Inter이며 한글에는 기기의 한글 글꼴을 사용합니다. [Inter 라이선스](assets/fonts/Inter-LICENSE.txt)

- **BibTeX 파서**는 Citation.js 버전 0.9.0을 사용합니다. [Citation.js](https://github.com/citation-js/citation-js/tree/51a37ce28fd3508e5cc2957b7d17794cdbad8ed0/packages/plugin-bibtex) · [라이선스](assets/bibtex/Citation-LICENSES.txt)
