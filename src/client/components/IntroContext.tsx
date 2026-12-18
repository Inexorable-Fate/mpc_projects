import { createContext, useEffect, useState } from 'react'

export const IntroContext = createContext<[boolean, React.Dispatch<React.SetStateAction<boolean>>]>([
  false,
  () => { throw Error() },
])

const introKey = 'intro'

const initIntro = () => {
  const value = localStorage.getItem(introKey)
  const showIntro = value !== null ? JSON.parse(value) : true
  return showIntro
}

export const useIntro = (): [boolean, React.Dispatch<React.SetStateAction<boolean>>] => {
  const [intro, setIntro] = useState(initIntro)
  useEffect(() => {
    localStorage.setItem(introKey, JSON.stringify(intro))
  }, [intro])
  return [intro, setIntro]
}
