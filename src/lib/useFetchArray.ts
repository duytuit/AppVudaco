import { useEffect, useRef, useState } from 'react'
import { unstable_batchedUpdates } from 'react-native'
import { isArray, isNumber, uniq, } from 'underscore'
import eventEmitter from './EventEmitter'
export type Api = (...args: any) => any
type Config<T> = {
  init?: Array<T>
  limit?: number
  name?: string
  autoRefresh?: boolean
  key?: string
}
const isSuccess = (res: any) => res.success == true

export function useFetchArray<T>(Api: Api, innitParams: Record<string, any>, config: Config<T>) {
  const { limit = 20, init = [], autoRefresh = true, key = "id" } = config
  const page = useRef(1)
  const isEndMore = useRef(false)
  const params = useRef({ ...innitParams })
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const isEnd = () => isEndMore.current
  const updateParams = (e: any) => params.current = { ...params.current, ...e }
  const setIsEndMore = (e: boolean) => isEndMore.current = e
  const getParams = () => params.current
  const setPage = (e: number) => page.current = e
  const getConfig = () => ({
    page: page.current,
    pageSize: limit,
    // offset: (page.current - 1) * limit
  })

  const [count, setCount] = useState(0)
  const [data, setData] = useState<Array<T>>(init)
  const onLoadMore = async () => {
    if (isEnd() || isLoading) return

    unstable_batchedUpdates(() => {
      setIsLoadingMore(true)
      setPage(page.current + 1)
    })

    try {
      const res = await Api({ ...getParams(), ...getConfig() })
      if (!isSuccess(res)) return

      const data = isArray(res.data) ? res.data : []
      isEndMore.current = data.length < limit

      if (!data.length) return

      setData((prev: T[]) =>
        uniq([...prev, ...data], i => (i as any)?.[key])
      )
    } finally {
      setIsLoadingMore(false)
    }
  }

  const onRefresh = async (query: Record<string, any> = {}) => {
    updateParams(query)

    unstable_batchedUpdates(() => {
      setIsLoading(true)
      setIsEndMore(false)
      setPage(1)
      setIsLoadingMore(false)
    })

    try {
      const res = await Api({ ...getParams(), ...getConfig() })

      if (!isSuccess(res)) {
        setData([])
        return
      }

      if (isNumber(res.count)) {
        setCount(res.count)
      }

      const data = isArray(res.data) ? res.data : []
      isEndMore.current = data.length < limit
      setData(data)
    } catch {
      setData([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => { autoRefresh && onRefresh() }, [])
  useEffect(() => {
    const { name } = config
    if (!name) return

    const _push = eventEmitter.subscribe(`${name}/push`,
      (item: T) => {
        setData(prev => {
          if ((item as any)?.[key] != null) {
            const exists = prev.some(
              (i: any) => i?.[key] != null && i?.[key] === (item as any)?.[key]
            )
            if (exists) return prev
          }
          return [...prev, item]
        })
      }
    )

    const _remove = eventEmitter.subscribe(`${name}/remove`,
      (id: string | number) => {
        setData(prev =>
          prev.filter(
            (item: any) => item?.[key] == null || item?.[key] !== id
          )
        )
      }
    )

    const _update = eventEmitter.subscribe(`${name}/update`,
      (item: T) => {
        if ((item as any)?.[key] == null) return

        setData(prev =>
          prev.map((i: any) =>
            i?.[key] === (item as any)?.[key] ? { ...i, ...item } : i
          )
        )
      }
    )
    const _refresh = eventEmitter.subscribe(`${name}/refresh`,
      () => {
        onRefresh()
      }
    )

    return () => {
      _push?.remove?.()
      _remove?.remove?.()
      _update?.remove?.()
      _refresh?.remove?.()
    }
  }, [])




  return {
    isLoading,
    data,
    count,
    onRefresh,
    onLoadMore,
    isLoadingMore,
    isEndMore,
    updateParams,
  }
}