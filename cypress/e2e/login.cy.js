// ============================================================
// 로그인 페이지 E2E 테스트
// ============================================================
// describe(): 테스트들을 그룹으로 묶는 블록 (테스트 스위트)
// it(): 개별 테스트 케이스 하나를 정의
// beforeEach(): 각 it() 실행 전마다 반복 실행되는 사전 작업
// cy.get(): CSS 셀렉터로 DOM 요소를 찾음
// .should(): 찾은 요소에 대해 조건을 검증 (assertion)
// .and(): .should() 뒤에 이어서 추가 조건 검증 (체이닝)
// cy.url(): 현재 브라우저 URL을 가져옴
// cy.window(): 브라우저의 window 객체에 접근
// cy.stub(): 특정 함수를 가짜(stub)로 교체하여 동작을 제어
// ============================================================

describe('로그인 페이지', () => {
  // 각 테스트 실행 전마다 로그인 페이지로 이동
  beforeEach(() => {
    cy.visit('/login') // cypress.config.js의 baseUrl(http://localhost:5173) + '/login'으로 이동
  })

  // --- TC-LOGIN-001: UI 요소 표시 확인 ---
  it('로그인 페이지가 정상적으로 표시된다', () => {
    cy.get('h1').should('contain', '로그인')                              // h1 태그에 '로그인' 텍스트가 있는지
    cy.get('input[placeholder="아이디"]').should('be.visible')             // 아이디 인풋이 화면에 보이는지
    cy.get('input[placeholder="비밀번호"]').should('be.visible')           // 비밀번호 인풋이 화면에 보이는지
    cy.get('.login-button').should('be.visible').and('contain', '로그인')  // 로그인 버튼이 보이고 텍스트가 맞는지
  })

  // --- TC-LOGIN-002: 정상 로그인 ---
  it('올바른 계정으로 로그인 성공 시 메인 페이지로 이동한다', () => {
    // cy.stub()으로 Math.random을 항상 0.5를 반환하도록 교체
    // → 0.5 > 0.2 이므로 서버 오류(20%)가 절대 발생하지 않음
    // → 테스트의 결과가 매번 동일하게 보장됨 (테스트 안정성 확보)
    cy.window().then((win) => {
      cy.stub(win.Math, 'random').returns(0.5)
    })

    cy.get('input[placeholder="아이디"]').type('admin')    // 아이디 인풋에 'admin' 타이핑
    cy.get('input[placeholder="비밀번호"]').type('1234')    // 비밀번호 인풋에 '1234' 타이핑
    cy.get('.login-button').click()                         // 로그인 버튼 클릭

    cy.url().should('include', '/main')                    // URL이 /main을 포함하는지 (페이지 이동 확인)
    cy.get('h1').should('contain', '안녕하세요 admin님')    // 메인 페이지의 환영 메시지 확인
  })

  // --- TC-LOGIN-003: 비밀번호 오류 ---
  it('틀린 비밀번호 입력 시 에러 메시지가 표시된다', () => {
    cy.get('input[placeholder="아이디"]').type('admin')
    cy.get('input[placeholder="비밀번호"]').type('wrong')   // 틀린 비밀번호
    cy.get('.login-button').click()

    cy.get('.login-error').should('be.visible')             // 에러 메시지 요소가 화면에 보이는지
      .and('contain', '아이디나 비밀번호가 틀렸습니다')       // 에러 메시지 텍스트 확인
    cy.url().should('include', '/login')                    // 페이지 이동 없이 로그인 페이지에 머물러 있는지
  })

  // --- TC-LOGIN-004: 아이디 오류 ---
  it('틀린 아이디 입력 시 에러 메시지가 표시된다', () => {
    cy.get('input[placeholder="아이디"]').type('wrong')     // 틀린 아이디
    cy.get('input[placeholder="비밀번호"]').type('1234')
    cy.get('.login-button').click()

    cy.get('.login-error').should('be.visible')
      .and('contain', '아이디나 비밀번호가 틀렸습니다')
    cy.url().should('include', '/login')
  })

  // --- TC-LOGIN-005: 둘 다 빈 입력 ---
  it('아이디와 비밀번호 모두 빈 상태로 로그인 시도하면 에러가 표시된다', () => {
    cy.get('.login-button').click()                         // 아무것도 입력하지 않고 바로 클릭

    cy.get('.login-error').should('be.visible')
      .and('contain', '아이디와 비밀번호를 입력해주세요')
  })

  // --- TC-LOGIN-006: 아이디만 입력 ---
  it('아이디만 입력하고 비밀번호 비우면 에러가 표시된다', () => {
    cy.get('input[placeholder="아이디"]').type('admin')     // 아이디만 입력
    cy.get('.login-button').click()                         // 비밀번호는 빈 상태로 클릭

    cy.get('.login-error').should('be.visible')
      .and('contain', '아이디와 비밀번호를 입력해주세요')
  })

  // --- TC-LOGIN-007: 비밀번호만 입력 ---
  it('비밀번호만 입력하고 아이디 비우면 에러가 표시된다', () => {
    cy.get('input[placeholder="비밀번호"]').type('1234')    // 비밀번호만 입력
    cy.get('.login-button').click()

    cy.get('.login-error').should('be.visible')
      .and('contain', '아이디와 비밀번호를 입력해주세요')
  })

  // --- TC-LOGIN-008: 비밀번호 마스킹 ---
  it('비밀번호 입력 시 마스킹(●) 처리된다', () => {
    // input의 type이 'password'이면 브라우저가 자동으로 ●●●● 처리함
    cy.get('input[placeholder="비밀번호"]')
      .should('have.attr', 'type', 'password')              // type 속성이 'password'인지 확인
  })

  // --- TC-LOGIN-009: Enter 키 로그인 ---
  it('Enter 키로 로그인할 수 있다', () => {
    cy.window().then((win) => {
      cy.stub(win.Math, 'random').returns(0.5)              // 서버 오류 방지
    })

    cy.get('input[placeholder="아이디"]').type('admin')
    cy.get('input[placeholder="비밀번호"]').type('1234{enter}') // {enter}는 Cypress 특수 문법으로 Enter 키 입력

    cy.url().should('include', '/main')                     // Enter로도 로그인이 되어 메인으로 이동했는지
  })

  // --- TC-LOGIN-010: 서버 오류 시나리오 ---
  it('서버 오류 발생 시 에러 메시지가 표시된다', () => {
    // Math.random이 0.1을 반환하도록 고정
    // → 0.1 < 0.2 이므로 서버 오류 조건에 걸림 (의도적으로 서버 에러 발생시킴)
    cy.window().then((win) => {
      cy.stub(win.Math, 'random').returns(0.1)
    })

    cy.get('input[placeholder="아이디"]').type('admin')
    cy.get('input[placeholder="비밀번호"]').type('1234')
    cy.get('.login-button').click()

    cy.get('.login-error').should('be.visible')
      .and('contain', '서버 오류가 발생했습니다')
    cy.url().should('include', '/login')                    // 로그인 실패이므로 페이지 이동 없음
  })
})
