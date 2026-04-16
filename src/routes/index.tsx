import { Link, createFileRoute } from '@tanstack/react-router'

const HOOK_SECTIONS = [
  {
    title: 'Makkelijk',
    routes: [
      '/hooks/useState',
      '/hooks/useEffect',
      '/hooks/useRef',
      '/hooks/useContext',
    ],
  },
  {
    title: 'Gemiddeld',
    routes: [
      '/hooks/useReducer',
      '/hooks/useMemo',
      '/hooks/useCallback',
      '/hooks/useId',
      '/hooks/useDeferredValue',
      '/hooks/useTransition',
      '/hooks/useOptimistic',
      '/hooks/useLayoutEffect',
    ],
  },
  {
    title: 'Geavanceerd',
    routes: [
      '/hooks/useImperativeHandle',
      '/hooks/useInsertionEffect',
      '/hooks/useSyncExternalStore',
      '/hooks/useDebugValue',
      '/hooks/useEffectEvent',
      '/hooks/useActionState',
    ],
  },
] as const

export const Route = createFileRoute('/')({
  component: () => (
    <div>
      <h1>React hooks</h1>
      {HOOK_SECTIONS.map(({ title, routes }) => (
        <section key={title}>
          <h2>{title}</h2>
          <ul>
            {routes.map((path) => {
              const name = path.slice('/hooks/'.length)
              return (
                <li key={path}>
                  <Link to={path}>{name}</Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  ),
})
