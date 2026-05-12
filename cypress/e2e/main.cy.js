// ============================================================
// 메인 페이지 E2E 테스트
// ============================================================

describe('메인 페이지', () => {
  // 각 테스트 전에 로그인 상태를 만들어놓음
  // 실제 로그인 과정을 거치지 않고, localStorage에 직접 유저 정보를 넣음
  // → 로그인 API의 20% 서버 오류에 영향받지 않아 테스트가 안정적
  // → 메인 페이지 자체의 기능만 독립적으로 테스트 가능
  beforeEach(() => {
    cy.window().then((win) => {
      // localStorage에 로그인 유저 정보를 직접 세팅
      win.localStorage.setItem('user', JSON.stringify({ id: 'admin' }))
    })
    cy.visit('/main') // 메인 페이지로 이동
  })

  // --- TC-MAIN-001: 환영 메시지 확인 ---
  it('환영 메시지에 사용자 아이디가 표시된다', () => {
    // h1 태그에 로그인한 유저 ID(admin)가 포함된 환영 메시지가 있는지 확인
    cy.get('h1').should('contain', '안녕하세요 admin님')
  })

  // --- TC-MAIN-002: 로그아웃 버튼 확인 ---
  it('로그아웃 버튼이 표시된다', () => {
    cy.get('.logout-button').should('be.visible')           // 버튼이 화면에 보이는지
      .and('contain', '로그아웃')                            // 버튼 텍스트가 '로그아웃'인지
  })

  // --- TC-MAIN-003: 로그아웃 → 페이지 이동 ---
  it('로그아웃 클릭 시 로그인 페이지로 이동한다', () => {
    cy.get('.logout-button').click()                        // 로그아웃 버튼 클릭
    cy.url().should('include', '/login')                    // URL이 /login으로 바뀌었는지
  })

  // --- TC-MAIN-004: 로그아웃 → localStorage 삭제 확인 ---
  it('로그아웃 후 localStorage에서 유저 정보가 삭제된다', () => {
    cy.get('.logout-button').click()
    // cy.window()로 브라우저의 window 객체에 접근하여 localStorage 직접 확인
    cy.window().then((win) => {
      // 로그아웃 후 'user' 키가 null이어야 함 (삭제됨)
      expect(win.localStorage.getItem('user')).to.be.null
    })
  })

  // --- TC-AUTH-001: 비로그인 접근 차단 ---
  it('비로그인 상태로 메인 페이지 접근 시 로그인 페이지로 리다이렉트된다', () => {
    cy.clearLocalStorage()                                  // localStorage 비우기 (로그아웃 상태 만들기)
    cy.visit('/main')                                       // 메인 페이지에 직접 접근 시도
    cy.url().should('include', '/login')                    // 로그인 페이지로 강제 이동되었는지
  })
})
