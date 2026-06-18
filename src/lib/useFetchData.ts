import { useEffect, useRef, useState } from 'react'
import { Api, } from './useFetchArray'
type Config = {
  init?: any
  limit?: number
  cache?: string
  onSuccess?: (res: any) => void
}
type Result<T> = { isLoading: boolean, data: T, onRefresh: () => void }

export function useFetchData<T = any>(Api: Api, innitParams: Record<string, any>, config?: Config): Result<T> {
  const { init = {} } = config ?? { init: {}, cache: null }
  const [data, setData] = useState(init)
  const [isLoading, setIsLoading] = useState(false)
  const onRefresh = async () => {
    setIsLoading(true)
    const res = await Api({ ...innitParams })
    if (res.isSuccess && res.data) {
      setData(res.data)
      if (config?.onSuccess) config.onSuccess(res.data)
    }
    setIsLoading(false)
  }
  useEffect(() => { onRefresh() }, [])
  return { isLoading, data, onRefresh, }
}
