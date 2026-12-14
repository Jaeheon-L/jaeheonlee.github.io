# Jaeheon Lee · GitHub Pages

압축을 풀고 index.html이 저장소 최상위에 오도록 전체 폴더 내용을 업로드하세요. Settings → Pages → Deploy from a branch → main → /(root) → Save를 선택하세요. 별도 빌드가 필요 없습니다.

기본 GitHub Pages 주소에서 홈과 career/, research/, teaching/, accomplishment/, skills/, otheractivities/를 확인하세요. 기존 도메인은 아직 연결하지 않았습니다. 전환 시 GitHub에서 도메인 소유권을 확인하고 Custom domain을 등록한 후 DNS를 변경하세요. 기존 메일과 ceramics 서브도메인 레코드를 유지하세요. Ceramics가 닷홈 빌더에 의존한다면 별도로 이전한 뒤 해지하세요.

## 수정

content.js에서 publications.Journals 배열 첫 부분에 기존 항목과 같은 형식으로 text와 url을 추가하세요. 저자 (연도). 제목. 저널 순서를 권장합니다. 개수와 검색 결과는 자동 갱신됩니다. 링크와 경력 등도 같은 파일에서 관리합니다. 홈 소개와 대표 논문 선택은 app.js의 home 함수에서 변경합니다. 스타일은 style.css에서 수정합니다. JavaScript가 필요합니다.

2026-12-13 공개 페이지 기준. 인물 사진 출처는 기존 홈페이지의 Nico Novoa-Marhcant 표기 파일입니다. 공개 배포 전에 이미지 사용 권한과 CV 공유 설정을 확인하세요. 원본 외부 영상과 일부 활동 사진, 빌더 관리자 기능은 포함하지 않았습니다.
