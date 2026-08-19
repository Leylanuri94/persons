// // 1. Şəxslər array-i (Daha çox ad, müxtəlif yaş, büdcə və kitab siyahıları ilə)
const persons = [
  {
    name: "Leyla",
    age: 22,
    budget: 45,
    isStudent: true,
    booksBought: ["Math", "History"],
  },
  {
    name: "Orxan",
    age: 16,
    budget: 15,
    isStudent: true,
    booksBought: ["Novel"],
  },
  {
    name: "Aysel",
    age: 30,
    budget: 120,
    isStudent: false,
    booksBought: ["Science", "Biography", "Art"],
  },
  {
    name: "Elmir",
    age: 19,
    budget: 60,
    isStudent: true,
    booksBought: ["Physics"],
  },
  { name: "Nigar", age: 25, budget: 10, isStudent: false, booksBought: [] },
  {
    name: "Tural",
    age: 17,
    budget: 35,
    isStudent: true,
    booksBought: ["Novel", "Chemistry"],
  },
  {
    name: "Sevda",
    age: 41,
    budget: 200,
    isStudent: false,
    booksBought: ["History", "Art", "Biography"],
  },
  {
    name: "Kamran",
    age: 21,
    budget: 85,
    isStudent: true,
    booksBought: ["Math", "Physics"],
  },
  {
    name: "Günel",
    age: 28,
    budget: 50,
    isStudent: false,
    booksBought: ["Novel"],
  },
  { name: "Murad", age: 15, budget: 20, isStudent: true, booksBought: [] },
];

// // 2. Kitabxana/Mağaza array-i (Daha çox kitab, qiymət və kateqoriyalarla)
const bookstore = [
  { title: "Math", price: 20, category: "Education", inStock: true },
  { title: "Novel", price: 12, category: "Fiction", inStock: true },
  { title: "Science", price: 35, category: "Education", inStock: false },
  { title: "Biography", price: 25, category: "Non-Fiction", inStock: true },
  { title: "Physics", price: 30, category: "Education", inStock: true },
  { title: "Art", price: 15, category: "Art", inStock: true },
  { title: "History", price: 18, category: "Non-Fiction", inStock: true },
  { title: "Chemistry", price: 28, category: "Education", inStock: true },
  { title: "Fantasy", price: 22, category: "Fiction", inStock: false },
  { title: "Poetry", price: 10, category: "Art", inStock: true },
];
// Tapşırıq 1 (Büdcə və Şərt): for və if istifadə edərək elə bir funksiya yazın ki, büdcəsi 30-dan çox olan və həmçinin isStudent dəyəri true olan şəxslərin adlarını tapsın.

// function checkPersons() {
//   for (let i = 0; i < persons.length; i++) {
//     if (persons[i].budget > 30 && persons[i].isStudent === true) {
//       console.log(persons[i].name);
//     }
//   }
// }
// checkPersons();

// Tapşırıq 2 (Anbar və Kateqoriya): bookstore üzərində gəzərək yalnız kateqoriyası "Education" olan və anbarda mövcud (inStock: true) kitabların orta qiymətini hesablayan funksiya qurun.

// Tapşırıq 3 (Məntiqi Operatorlar və Qlobal Array):
// getSpecialPersons adlı funksiya yazın. Funksiyanın içində birbaşa qlobal olaraq təyin edilmiş persons array-indən istifadə edin. for dövrü və məntiqi operatorlardan (&&, ||) istifadə edərək elə şəxsləri seçin ki:

// Ya yaşı 18-dən kiçik və büdcəsi 20-dən çox olsun,

// YA DA tələbə olsun (isStudent: true) və aldığı kitabların sayı (booksBought.length) 1-dən çox olsun.
// Şərtə uyğun gələn şəxslərin adlarını birbaşa konsola (console.log) çıxarın.
// function getSpecialPersons() {
//   for (let i = 0; i < persons.length; i++) {
//     if (
//       (persons[i].age < 18 && persons[i].budget > 20) ||
//       (persons[i].isStudent === true && persons[i].booksBought.length > 1)
//     ) {
//       console.log(persons[i].name);
//     }
//   }
// }
// getSpecialPersons ();
// Tapşırıq 4 (Çoxşaxəli Kitab Filtri və Qlobal Array):
// filterSpecialBooks adlı funksiya yazın . Qlobal olaraq təyin edilmiş bookstore array-i üzərində for və if vasitəsilə əməliyyat aparın. Elə kitabları seçin ki:

// Kateqoriyası ya "Fiction", ya da "Art" olsun (|| operatoru),

// Qiyməti 20-dən az və ya bərabər olsun (<= 20),

// Və mütləq anbarda mövcud olsun (inStock dəyəri true olsun).
// Tapılan kitabların adlarını birbaşa konsola (console.log) çıxarın.

// function filterSpecialBooks() {
//   for (let i = 0; i < bookstore.length; i++) {
//     if (
//       (bookstore[i].category == "Finction" || bookstore[i].category == "Art") &&
//       bookstore[i].price <= 20 &&
//       bookstore[i].inStock === true
//     ) {
//       console.log(bookstore[i].title);
//     }
//   }
// }
// filterSpecialBooks();
// Tapşırıq 5 (Büdcə və Yaş məhdudiyyəti):
// printQualifiedPersons adlı funksiya yazın. Qlobal persons array-i üzərində for və if vasitəsilə yoxlama aparın. Elə şəxsləri seçin ki:

// Yaşı 20-dən böyük və ya bərabər olsun (age >= 20),

// Və büdcəsi 40-dan çox olsun (budget > 40),

// Və ya tələbə olmasın (isStudent === false).
// Tapılan şəxslərin adlarını birbaşa konsola (console.log) çıxarın.
// function printQualifiedPersons() {
//   for (let i = 0; i < persons.length; i++) {
//     if (
//       (persons[i].age >= 20 && persons[i].budget > 40) ||
//       persons[i].isStudent === false
//     ) {
//       console.log(persons[i].name);
//     }
//   }
// }
// printQualifiedPersons();
// Tapşırıq 6 (Qiymət Aralığı və Kateqoriya):
// printFilteredBooks adlı funksiya yazın (parametrsiz). Qlobal bookstore array-indən istifadə edin. for dövrü, if və məntiqi operatorlardan istifadə edərək elə kitabları seçin ki:

// Kateqoriyası ya "Education", ya da "Non-Fiction" olsun (||),

// Qiyməti 15-dən böyük və ya bərabər, həmçinin 30-dan kiçik və ya bərabər olsun (&&),

// Anbarda mövcud olsun (inStock: true).
// Şərtə uyğun gələn kitabların adlarını birbaşa konsola (console.log) çıxarın.
// function printFilteredBooks() {
//   for (let i = 0; i < bookstore.length; i++) {
//     if (
//       (bookstore[i].category == "Education" ||
//         bookstore[i].category == "Non-Fiction") &&
//       bookstore[i].price >= 15 &&
//       bookstore[i].price <= 30 &&
//       bookstore[i].inStock == true
//     ) {
//       console.log(bookstore[i].title);
//     }
//   }
// }
// printFilteredBooks();
// Tapşırıq 7 (Kitab Alış Sayı və Büdcə Uyğunluğu):
// printActiveBuyers adlı funksiya yazın (parametrsiz). Qlobal persons array-i üzərində işləyin. for, if və məntiqi operatorlar vasitəsilə elə şəxsləri seçin ki:

// Büdcəsi 50-dən çoxdur VƏ YA tələbədir (isStudent: true),

// Və mütləq aldığı kitabların sayı (booksBought.length) 1-dən çox olsun (&&).
// Tapılan şəxslərin adlarını birbaşa konsola (console.log) çıxarın.
// function printActiveBuyers() {
//   for (let i = 0; i < persons.length; i++) {
//     if (
//       (persons[i].budget > 50 || persons[i].isStudent == true) &&
//       persons[i].booksBought.length > 1
//     ) {
//       console.log(persons[i].name);
//     }
//   }
// }
// printActiveBuyers();
