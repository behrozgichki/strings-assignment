// Q1
let name = "Saboor"
function Lowercasename(name) {
    return name.toLowerCase()
}
console.log(Lowercasename(name));

// Q2
let shouting = "hello"
console.log(shouting.toUpperCase());
// Q3
let countCharacters = "Ubaidullah"
console.log(countCharacters.length);
// Q4
let firstCharacterString = "Shabir";

function firstCharacter(str) {
    return str.charAt(0);
}

console.log(firstCharacter(firstCharacterString));
// Q5
let lastCharacterString = "Shabir";
function lastCharacter(str) {
    return str.charAt(str.length - 1)
}
console.log(lastCharacter(lastCharacterString));
// Q6
let sentence = "My Favourite fruit is apple."
console.log(sentence.indexOf("apple"));
// Q7
let sentence2 = "We play Football in evening and enjoy it"
let firstSpace = sentence2.indexOf(" ");
let firstWord = sentence2.slice(0 , firstSpace);
console.log(firstWord);
// Q8
let badSentence = "Doing exercise is bad for health.";
console.log(badSentence.replace("bad" , "good"));
// Q9
let text = "Hello, this is a JavaScript example.";
console.log(text.replaceAll(/[aeiou]/g, "*"));
// Q10
let str = "Coding is the best job in the world"
console.log(str.split(" "));
// Q11
let word = "computer"
let capitalized = word.charAt(0).toUpperCase() + word.slice(1)
console.log(capitalized);
// Q12
let sentence3 = "Learning Javascript is hard but enjoyable";
function secondWord(str) {
    let words = str.split(" ") 
    return words[1]
}
console.log(secondWord(sentence3));
// Q13
let censorSentence = "The man is dumb and his words are also dumb"
console.log(censorSentence.replaceAll("dumb" , "****"));
// Q14
let sentence4 = "Cristiano is known as most goal scorer in football history";
console.log(sentence4.split(" ").length);
// Q15
let wordExist = "The most loyal animal is dog in the world"
function checkExistence(str) {
    return str.indexOf("dog") !== -1

}
console.log(checkExistence(wordExist));
// Q16
let email = "javascript@email.com"
function getDomain(email) {
    return email.split("@")[1]
}
console.log(getDomain(email));
// Q17
let sentnce5 = "My name is Behroz Ashraf Gichki"
console.log(sentnce5.split(" ").reverse().join(" "));
// Q18







