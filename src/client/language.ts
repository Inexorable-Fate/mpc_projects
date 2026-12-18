const languageNames = new Intl.DisplayNames(
  undefined,
  { type: 'language' },
)

export const getLanguageName = (code: string): string => languageNames.of(code) ?? code
