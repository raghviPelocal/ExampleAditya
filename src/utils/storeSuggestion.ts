export function getUserSuggestions(
  userSuggestionsData: Map<string, object>,
  email: string,
) {
  return userSuggestionsData.get(email);
}

export function storeUserSuggestions(
  userSuggestionsData: Map<string, object>,
  email: string,
  userSuggestionObject: object,
) {
  const map = userSuggestionsData;
  map.set(email, userSuggestionObject);
  return map;
}

export function hasUserSuggestions(
  userSuggestionsData: Map<string, object>,
  email: string,
) {
  if (userSuggestionsData.has(email)) {
    return true;
  }
  return false;
}
