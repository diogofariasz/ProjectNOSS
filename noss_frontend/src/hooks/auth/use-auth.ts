import api from '@/lib/axios'
import { useAuthStore } from '@/store/authStore'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

type LoginProps = {
  email: string
  password: string
}

export function useAuth() {
  const { accessToken, setAccessToken, role, setRole, id, setId } =
    useAuthStore()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function login({ email, password }: LoginProps) {
    setIsLoading(true)
    setError(null)

    try {
      const { data } = await api.post(
        '/auth/signin',
        {
          email,
          password,
        },
        {
          withCredentials: true,
        },
      )

      setId(data.id)
      setRole(data.role)
      setAccessToken(data.accessToken)
      navigate({ to: '/dashboard/home' })
    } catch (err: any) {
      console.error('Erro ao logar:', err)
      setError('E-mail ou senha inválidos')
    } finally {
      setIsLoading(false)
    }
  }

  async function logout() {
    try {
      await api.post(
        '/auth/signout',
        {},
        { withCredentials: true },
      )
    } catch (err) {
      console.warn('Erro ao deslogar:', err)
    } finally {
      setId(null)
      setRole(null)
      setAccessToken(null)
      navigate({ to: '/auth/login' })
    }
  }

  // useEffect(() => {
  //   if (!accessToken) tryRefreshToken();
  // }, []);

  return {
    id,
    accessToken,
    login,
    logout,
    isAuthenticated: !!accessToken,
    isAdmin: role == 'MASTER',
    isLoading,
    error,
  }
}
