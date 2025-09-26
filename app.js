// ===================== 1. length =====================
// Masala 1: String uzunligini toping
function stringLength1(str) {
    return str.length
}
console.log(stringLength1('salom'));

// Input: "Salom" => Output: 5

// Masala 2: Ism uzunligi 10 dan katta yoki kichikligini tekshiring
function stringLength2(name) {
  return name.length > 10 ? "Uzun ism" : "Qisqa ism";
}
console.log(stringLength2("Abdulloh"))

function stringLength(name){
    if(name.length >= 10){
        return 'Uzun ism';
    }else{
        return 'Qisqa ism';
    }
}
console.log(stringLength("Muhammadilyor"))
// Input: "Abdulloh" => Output: "Qisqa ism"


// ===================== 2. charAt() =====================
// Masala 1: "JavaScript" so'zining 4-indexidagi belgini qaytaring
function charAtExample1() {
    return "JavaScript".charAt(4)
}
console.log(charAtExample1());
// Output: "S"

// Masala 2: Ismning oxirgi harfini qaytaring
function charAtExample2(name) {
   return name.charAt(name.length -1);
}
console.log(charAtExample2("Asad"));
// Input: "Asad" => Output: "d"


// ===================== 3. charCodeAt() =====================
// Masala 1: "A" harfining Unicode qiymatini toping
function charCodeAt1() {
    return "A".charCodeAt(0)
}
console.log(charCodeAt1());

// Output: 65

// Masala 2: "salom" so'zining 2-indexidagi belgining Unicode qiymatini toping
function charCodeAt2() {
    return "salom".charCodeAt(2)
}
console.log(charCodeAt2());

// Output: 108



// ===================== 4. codePointAt() =====================
// Masala 1: 🙂 emoji codePoint qiymatini chiqaring
function codePointAt1() {
     return "🙂".codePointAt(0)
}
console.log(codePointAt1());

// Masala 2: "Hello" so'zidagi 1-indexdagi belgining codePoint qiymatini chiqaring
function codePointAt2() {
  return "Hello".codePointAt(1)
}
console.log(codePointAt2());




// ===================== 5. concat() =====================
// Masala 1: "Salom" va "Dunyo" so'zlarini birlashtiring
function concat1() {
    return "Salom".concat(" ","Dunyo")
}
console.log(concat1());


// Masala 2: Ism va familiyani concat yordamida birlashtiring
function concat2(firstName, lastName) {
  return firstName.concat(" ", lastName);
}
console.log(concat2("Mubina", "Abdumannonova"));


// ===================== 6. at() =====================
// Masala 1: "JavaScript" oxirgi belgisi
function at1() {
    return "JavaScript".at(-1)
}
console.log(at1());

// Masala 2: "Frontend" 2-indexdagi belgi
function at2() {
    return "Frontend".at(2)
}
console.log(at2());


// ===================== 7. [ ] =====================
// Masala 1: "Backend" 3-indexdagi belgi
function bracket1() {
    return "Backend"[3];
}
console.log(bracket1());


// Masala 2: "Developer" birinchi harfi
function bracket2() {
  return "Developer"[0];
}
console.log(bracket2());



// ===================== 8. slice() =====================
// Masala 1: "JavaScript" dan "Script" qismini ajrating
function slice1() {
    return "JavaScript".slice(4)
}
console.log(slice1());


// Masala 2: Birinchi 5 ta belgini ajrating
function slice2(str) {
  return str.slice(0, 5);
}
console.log(slice2("JavaScript"));


// ===================== 9. substring() =====================
// Masala 1: "Frontend" dan "end" qismini ajrating
function substring1() {
  return "Frontend".substring(5, 8);
}
console.log(substring1());


// Masala 2: "Salom Dunyo" dan "Salom" qismini ajrating
function substring2() {
  return "Salom Dunyo".substring(0,5);
}
console.log(substring2());



// ===================== 10. substr() =====================
// Masala 1: "JavaScript" substr(4, 6)
function substr1() {
  return "JavaScript".substr(4, 6);
}
console.log(substr1());


// Masala 2: "Developer" oxirgi 3 ta belgisi
function substr2() {
  return "Developer".substr(-3);
}
console.log(substr2());



// ===================== 11. toUpperCase() =====================
// Masala 1: "javascript" so'zini katta harflarga o'tkazing
function toUpperCase1() {
    return "javascript".toUpperCase()
}
console.log(toUpperCase1());


// Masala 2: Ism-familiyani katta harfda chiqaring
function toUpperCase2(name) {
  return name.toUpperCase();
}
console.log(toUpperCase2("Abdumannonova Mubina"));



// ===================== 12. toLowerCase() =====================
// Masala 1: "HELLO WORLD" kichik harflarga o'tkazing
function toLowerCase1() {
     return "HELLO WORLD".toLowerCase()
}
console.log(toLowerCase1());


// Masala 2: Emailni kichik harfda qaytaring
function toLowerCase2(email) {
  return email.toLowerCase();
}
console.log(toLowerCase2("EMAIL"));



// ===================== 13. isWellFormed() =====================
// Masala 1: "Salom" stringi well-formedligini tekshiring
function isWellFormed1() {
    return "Salom".isWellFormed()
}
console.log(isWellFormed1());


// Masala 2: Noto'g'ri emoji stringini tekshiring
function isWellFormed2(str) {
  return str.isWellFormed();
}
console.log(isWellFormed2("🙂"));



// ===================== 14. toWellFormed() =====================
// Masala 1: Noto'g'ri kodlangan belgini to'g'rilang
function toWellFormed1() {
    return "\uD800".toWellFormed();
}
console.log(toWellFormed1());


// Masala 2: "Hello\\uD800" ni to'g'ri stringga o'tkazing
function toWellFormed2() {
    return "Hello\\uD800".toWellFormed();
}
console.log(toWellFormed2());



// ===================== 15. trim() =====================
// Masala 1: "   Salom   " ni tozalang
function trim1() {
  return "   Salom   ".trim();
}
console.log(trim1())

// Masala 2: Inputdagi probelni tozalang
function trim2(str) {
  return str.trim();
}
console.log(trim2("   Hello World   "));


// ===================== 16. trimStart() =====================
// Masala 1: "   Dunyo" boshidagi bo'sh joylarni olib tashlang
function trimStart1() {
     return "   Dunyo".trimStart();
}
console.log(trimStart1());


// Masala 2: Parolning boshidagi probellarni olib tashlang
function trimStart2(password) {
    return password.trimStart();
}
console.log(trimStart2("    12345678"));



// ===================== 17. trimEnd() =====================
// Masala 1: "Salom   " oxiridagi probellarni olib tashlang
function trimEnd1() {
    return "Salom   ".trimEnd();
}
console.log(trimEnd1())

// Masala 2: Input oxiridagi probellarni olib tashlang
function trimEnd2(str) {
    return str.trimEnd();
}
console.log(trimEnd2("Salom    "));



// ===================== 18. padStart() =====================
// Masala 1: "7" ni "007" ko'rinishiga keltiring
function padStart1() {
    return "7".padStart(3, 0);
}
console.log(padStart1());


// Masala 2: "42" sonini uzunligi 5 bo'lishi uchun oldidan 0 qo'shing
function padStart2() {
     return "42".padStart(5,"0")
}
console.log(padStart2());



// ===================== 19. padEnd() =====================
// Masala 1: "Salom" ni uzunligi 10 bo'lishi uchun * bilan to'ldiring
function padEnd1() {
    return "salom".padEnd(10,"*")
}
console.log(padEnd1());


// Masala 2: Telefon raqamiga oxiridan 0000 qo'shing
function padEnd2(phone) {
  return phone.padEnd(phone.length + 4, "0");
}
console.log(padEnd2("998901234567"));


// ===================== 20. repeat() =====================
// Masala 1: "*" belgisi 10 marta
function repeat1() {
    return "*".repeat(10)
}
console.log(repeat1());


// Masala 2: "Ha" so'zi 3 marta
function repeat2() {
    return "ha".repeat(3);
}
console.log(repeat2());



// ===================== 21. replace() =====================
// Masala 1: "Salom Dunyo"dagi "Dunyo"ni "JavaScript"ga almashtiring
function replace1() {
    return "Salom Dunyo".replace("Dunyo","JavaScript")
}
console.log(replace1());

// Masala 2: Jumladagi birinchi bo'sh joyni - bilan almashtiring
function replace2(str) {
   return str.replace(" ", "-") ;
}
console.log(replace2("Salom Dunyo"));



// ===================== 22. replaceAll() =====================
// Masala 1: "a-a-a-a" stringidagi barcha a ni b ga almashtiring
function replaceAll1() {
    return "a-a-a-a".replaceAll("a","b")
}
console.log(replaceAll1());


// Masala 2: "Java Java Java"dagi barcha "Java"ni "JS"ga almashtiring
function replaceAll2() {
  return "Java Java Java".replaceAll("Java", "JS");
}
console.log(replaceAll2());


// ===================== 23. split() =====================
// Masala 1: "apple,banana,orange" ni massivga ajrating
function split1() {
    return "apple,banana,orange".split(",");
}
console.log(split1());


// Masala 2: "Hello World" ni bo'sh joy orqali massivga bo'ling
function split2() {
     return "Hello World".split(" ")
}
console.log(split2());
