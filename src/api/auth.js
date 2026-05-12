const MOCK_USER = {
  id: 'admin',
  password: '1234',
}

export function login(id, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!id || !password) {
        reject({ message: '아이디와 비밀번호를 입력해주세요.' })
        return
      }

      if (id === MOCK_USER.id && password === MOCK_USER.password) {
        if (Math.random() < 0.2) {
          reject({ message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' })
          return
        }
        const user = { id: MOCK_USER.id }
        localStorage.setItem('user', JSON.stringify(user))
        resolve(user)
      } else {
        reject({ message: '아이디나 비밀번호가 틀렸습니다.' })
      }
    }, 300)
  })
}

export function logout() {
  localStorage.removeItem('user')
}

export function getLoggedInUser() {
  const raw = localStorage.getItem('user')
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}
