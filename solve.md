function toCamelCase(str) {
  return str
    .split(/[-_]/)               
    .map((word, index) => {
      if (index === 0) return word; // first word stays same
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join('');
}

console.log(toCamelCase("the-stealth-warrior")); 
// theStealthWarrior

console.log(toCamelCase("The_stealth_warrior"));