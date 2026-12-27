type SearchOptions = {
  matchCase: boolean;
  ignoreAccents: boolean;
  wholeWords: boolean;
  isRegExp: boolean;
};

const defaultOptions: SearchOptions = {
  matchCase: false,
  ignoreAccents: false,
  wholeWords: false,
  isRegExp: false,
};

export { defaultOptions, type SearchOptions };
