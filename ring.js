// ხუთი ძირითადი ცვლადი
const studentName = "Mariami";
const birthYear = 2005;
let isActive = true;
let rank = "Apprentice";
let completedQuest = 1;


// დამატება და შეგირდის ასაკი
const currentYear = 2026 ;
const age = currentYear - birthYear;


//ბეჭდის სრული აღწერა (template literal-ის გამოყენებით)
console.log(`=== ring Description 
studentName: ${studentName}
birth Year: ${birthYear}
Age: ${age}
Active status: ${isActive}
Rank: ${rank}
Completed Quest: ${completedQuest}
===========`)


// typeof-ით გამოტანა ხუთივე ტიპის
console.log(typeof studentName)
console.log(typeof birthYear)
console.log(typeof isActive)
console.log(typeof rank)
console.log(typeof completedQuest)


// რანგისა და ქვესტების რაოდენობის შეცვლა 
rank = "ostati";
completedQuest = 2;

console.log(`==== Updated ring 
studentName: ${studentName}
birth Year: ${birthYear}
Age: ${age}
Active status: ${isActive}
Rank: ${rank}
Completed Quest: ${completedQuest}
===========`)  
    