// ============================================================
// Cypress 서포트 파일 (e2e.js)
// 모든 테스트 파일이 실행되기 전에 자동으로 로드됨
// 커스텀 명령어 정의 및 전역 설정을 여기에 작성
// ============================================================

// --- 커스텀 명령어: cy.login(id, password) ---
// Cypress.Commands.add()로 재사용 가능한 명령어를 등록
// 등록 후 테스트에서 cy.login('admin', '1234') 형태로 사용 가능
Cypress.Commands.add('login', (id, password) => {
  cy.visit('/login')                                        // 로그인 페이지로 이동
  if (id) cy.get('input[placeholder="아이디"]').type(id)       // id가 있으면 아이디 인풋에 타이핑
  if (password) cy.get('input[placeholder="비밀번호"]').type(password) // password가 있으면 비밀번호 인풋에 타이핑
  cy.get('.login-button').click()                            // 로그인 버튼 클릭
})

// --- 전역 beforeEach ---
// 모든 테스트(it) 실행 전마다 자동으로 실행됨
// 각 테스트가 독립적인 환경에서 돌아가도록 localStorage를 초기화
beforeEach(() => {
  cy.clearLocalStorage() // 이전 테스트에서 남은 로그인 정보 등을 깨끗이 삭제
})
