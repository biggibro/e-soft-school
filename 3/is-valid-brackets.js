function isValidBrackets(s) {
  const bracketsMap = {
    ')': '(',
    ']': '[',
    '}': '{',
  };

  const openBrackets = new Set(['(', '[', '{']);

  const stack = [];

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (openBrackets.has(char)) {
      stack.push(char);
    } else if (bracketsMap.hasOwnProperty(char)) {
      if (stack.length === 0) {
        return false;
      }

      const lastOpen = stack.pop();

      if (lastOpen !== bracketsMap[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}
