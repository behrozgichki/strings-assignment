// Q1
let name1 = "Saboor";
function Lowercasename(name) {
    return name.toLowerCase();
}
console.log(Lowercasename(name1));

// Q2
let shouting1 = "hello";
console.log(shouting1.toUpperCase());

// Q3
let countCharacters1 = "Ubaidullah";
console.log(countCharacters1.length);

// Q4
let firstCharacterString1 = "Shabir";
function firstCharacter(str) {
    return str.charAt(0);
}
console.log(firstCharacter(firstCharacterString1));

// Q5
let lastCharacterString1 = "Shabir";
function lastCharacter(str) {
    return str.charAt(str.length - 1);
}
console.log(lastCharacter(lastCharacterString1));

// Q6
let sentence1 = "My Favourite fruit is apple.";
console.log(sentence1.indexOf("apple"));

// Q7
let sentence2 = "We play Football in evening and enjoy it";
let firstSpace1 = sentence2.indexOf(" ");
let firstWord1 = sentence2.slice(0 , firstSpace1);
console.log(firstWord1);

// Q8
let badSentence1 = "Doing exercise is bad for health.";
console.log(badSentence1.replace("bad" , "good"));

// Q9
let text1 = "Hello, this is a JavaScript example.";
console.log(text1.replaceAll(/[aeiou]/g, "*"));

// Q10
let str1 = "Coding is the best job in the world";
console.log(str1.split(" "));

// Q11
let word1 = "computer";
let capitalized1 = word1.charAt(0).toUpperCase() + word1.slice(1);
console.log(capitalized1);

// Q12
let sentence3 = "Learning Javascript is hard but enjoyable";
function secondWord1(str) {
    let words1 = str.split(" "); 
    return words1[1];
}
console.log(secondWord1(sentence3));

// Q13
let censorSentence1 = "The man is dumb and his words are also dumb";
console.log(censorSentence1.replaceAll("dumb" , "****"));

// Q14
let sentence4 = "Cristiano is known as most goal scorer in football history";
console.log(sentence4.split(" ").length);

// Q15
let wordExist1 = "The most loyal animal is dog in the world";
function checkExistence1(str) {
    return str.indexOf("dog") !== -1;
}
console.log(checkExistence1(wordExist1));

// Q16
let email1 = "javascript@email.com";
function getDomain1(email) {
    return email.split("@")[1];
}
console.log(getDomain1(email1));

// Q17
let sentence5 = "My name is Behroz Ashraf Gichki";
console.log(sentence5.split(" ").reverse().join(" "));

// Q18
function isPalindrome1(word) {
    let lowerWord = word.toLowerCase();             
    let reversed = lowerWord.split("").reverse().join(""); 
    return lowerWord === reversed;          
}
console.log(isPalindrome1("Madam"));  
console.log(isPalindrome1("Hello"));  

// Q19
let text2 = "Hello, this is a JavaScript example.";
let count1 = 0;
let vowels1 = "aeiouAEIOU";
for (let i = 0; i < text2.length; i++) {
    if (vowels1.indexOf(text2.charAt(i)) !== -1) {
        count1++;
    }
}
console.log("Number of vowels:", count1);

// Q20
function alternateCase1(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str[i].toUpperCase();
        } else {
            result += str[i].toLowerCase();
        }
    }
    return result;
}
console.log(alternateCase1("hello"));       
console.log(alternateCase1("javascript"));  

// Q21
let sentence6 = "hello world from javascript";
let titleCased1 = sentence6
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
console.log(titleCased1);

// Q22
let sentence7 = "Hello hello world World";
let words2 = sentence7.toLowerCase().split(" ");
let uniqueWords1 = [...new Set(words2)];
console.log(uniqueWords1.join(" "));

// Q23
let email2 = "john.doe@example.com";
let masked1 = email2.split("@");
masked1[0] = masked1[0][0] + "***";
console.log(masked1.join("@"));

// Q24
let paragraph1 = "apple banana apple orange banana apple";
let words3 = paragraph1.toLowerCase().split(" ");
let freq1 = {};
let maxCount1 = 0;
let mostFreq1 = "";
for (let word of words3) {
    freq1[word] = (freq1[word] || 0) + 1;
    if (freq1[word] > maxCount1) {
        maxCount1 = freq1[word];
        mostFreq1 = word;
    }
}
console.log(mostFreq1);

// Q25
let fullName1 = "John Ronald Reuel Tolkien";
let initials1 = fullName1.split(" ").map(n => n.charAt(0).toUpperCase()).join(".") + ".";
console.log(initials1);

// Q26
function isAnagram1(str1, str2) {
    return str1.toLowerCase().split("").sort().join("") === str2.toLowerCase().split("").sort().join("");
}
console.log(isAnagram1("listen", "silent"));

// Q27
let text3 = "Apple banana apple orange apple";
let word2 = "apple";
let positions1 = [];
let words4 = text3.toLowerCase().split(" ");
for (let i = 0; i < words4.length; i++) {
    if (words4[i] === word2.toLowerCase()) positions1.push(i);
}
console.log(positions1);

// Q28
let sentence8 = "Hello world from javascript";
let reversedWords1 = sentence8.split(" ").map(w => w.split("").reverse().join("")).join(" ");
console.log(reversedWords1);

// Q29
function wrapText1(str, limit) {
    let words = str.split(" ");
    let lines = [];
    let currentLine = "";
    for (let word of words) {
        if ((currentLine + word).length <= limit) {
            currentLine += (currentLine ? " " : "") + word;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    }
    if (currentLine) lines.push(currentLine);
    return lines.join("\n");
}
console.log(wrapText1("This is a sample sentence for wrapping", 10));

// Q30
let sentence9 = "Find the longest word in this sentence";
let longest1 = sentence9.split(" ").reduce((a,b) => b.length > a.length ? b : a, "");
console.log(longest1);

// Q31
let paragraph2 = "bad word dumb example dumb";
let badWords1 = ["bad","dumb"];
for (let bw of badWords1) {
    paragraph2 = paragraph2.replaceAll(new RegExp(bw, "gi"), "***");
}
console.log(paragraph2);

// Q32
let str2 = "programming";
let repeated1 = [];
for (let char of str2) {
    if (str2.split(char).length - 1 > 1 && !repeated1.includes(char)) repeated1.push(char);
}
console.log(repeated1);

// Q33
let str3 = "aaabbbcc";
let result1 = "";
let i1 = 0;
while (i1 < str3.length) {
    let count = 1;
    while (i1 + 1 < str3.length && str3[i1] === str3[i1+1]) {
        count++;
        i1++;
    }
    result1 += str3[i1] + count;
    i1++;
}
console.log(result1);

// Q34
function checkPassword1(pwd) {
    return pwd.length >= 8 &&
           /[A-Z]/.test(pwd) &&
           /[a-z]/.test(pwd) &&
           /[0-9]/.test(pwd);
}
console.log(checkPassword1("Abc12345"));

// Q35
let post1 = "Loving #javascript and #coding";
let hashtags1 = post1.split(" ").filter(word => word.startsWith("#"));
console.log(hashtags1);

// Q36
let sentence10 = "make this camel case";
let camelCase1 = sentence10.split(" ").map((w,i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
console.log(camelCase1);

// Q37
let csv1 = "name,age,email";
let values1 = csv1.split(",");
console.log(values1);

// Q38
function customSplit1(str) {
    let arr = [];
    let word = "";
    for (let char of str) {
        if (char === " ") {
            if (word) arr.push(word);
            word = "";
        } else {
            word += char;
        }
    }
    if (word) arr.push(word);
    return arr;
}
console.log(customSplit1("Split this string without split"));

// Q39
let num1 = "1234567890";
let formatted1 = `(${num1.slice(0,3)}) ${num1.slice(3,6)}-${num1.slice(6)}`;
console.log(formatted1);

// Q40
let sentence11 = "madam is at civic center level";
let palindromes1 = sentence11.split(" ").filter(w => w.toLowerCase() === w.toLowerCase().split("").reverse().join(""));
console.log(palindromes1);



