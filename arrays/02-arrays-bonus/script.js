const teachers = [
  'Nathan',
  'Ed',
  'Fabio',
  'Phil',
  'Carlo',
  'Lewis',
  'Luca'
]; // NON MODIFICARE QUESTA VARIABILE

// 1. Inverti l'ordine degli insegnanti nell'array teachers
// e salva il risultato nella variabile reversedTeachers
const reversedTeachers = []
for (let index = 6; index >= 0; index--){
  console.log(teachers[index]);
  reversedTeachers.push(teachers[index]);
  
}

// 2. Crea un nuovo array chiamato 'longNames' che contenga solo gli insegnanti
// con un nome di lunghezza maggiore o uguale a 5 caratteri
const longNames = []
for (let index=0; index <= 6; index++)
 if (teachers[index].length >= 5){
  longNames.push(teachers[index])

 }
console.log(longNames);

// 3. Rimuovi 'Ed' dall'array teachers

teachers.splice(teachers.indexOf('Ed'),1)

// 4. Verifica se 'Fabio' è presente nell'array teachers
// e salva il risultato nella variabile isFabioPresent
let isFabioPresent = null;
for(index = 0; index <= 5; index++)
  if (teachers[index] == 'Fabio'){
    isFabioPresent = true;
    break;
    }
  console.log(isFabioPresent);

// 5. Unisci tutti gli insegnanti nell'array teachers in una stringa  separata da virgole e salvala nella variabile teachersString
const teachersString = teachers.join()
console.log(teachersString);

