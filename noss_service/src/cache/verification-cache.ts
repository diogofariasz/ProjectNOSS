import crypto from 'crypto'
import NodeCache from 'node-cache'

const verificationCodesCache = new NodeCache({ stdTTL: 120, checkperiod: 120 })

export enum VerificationCodeType {
  REGISTER = 'register',
  RESET_PASSWORD = 'reset_password',
}

type VerificationCodeData = {
  code: string
  attempts: number
}

function generateCode() {
  return crypto.randomInt(0, 999999).toString().padStart(6, '0')
}

function makeKey(email: string, type: VerificationCodeType) {
  return `${email}:${type}`
}

export function hasCode(email: string, type: VerificationCodeType) {
  return verificationCodesCache.has(makeKey(email, type))
}

export function generateAndStoreCode(
  email: string,
  type: VerificationCodeType
) {
  const code = generateCode()

  verificationCodesCache.set(makeKey(email, type), {
    code,
    attempts: 0,
  })

  return code
}

export function verifyAndInvalidateCode(
  email: string,
  type: VerificationCodeType,
  code: string
) {
  const key = makeKey(email, type)
  const cached = verificationCodesCache.get<VerificationCodeData>(key)

  if (!cached) {
    return {
      success: false,
      message: 'Código expirado, tente novamente.',
    }
  }

  if (cached.attempts >= 5) {
    return {
      success: false,
      message: 'Você já tentou muitas vezes.',
    }
  }

  if (cached.code !== code) {
    cached.attempts += 1
    verificationCodesCache.set(key, cached)

    return {
      success: false,
      message: 'Código errado.',
      leftAttempts: 5 - cached.attempts,
    }
  }

  verificationCodesCache.del(key)

  return {
    success: true,
    message: 'Success.',
  }
}
