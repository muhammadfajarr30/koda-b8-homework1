// let baris = "";
// let i = 0;
// do {
//   baris += "*";
//   i++;
//   console.log(baris);
// } while (i <= 4);

let i = 1;

do {
  let baris = "";
  let j = 1;
  do {
    baris += "*";
    j++;
  } while (j <= i);
  console.log(baris);
  i++;
} while (i <= 4);
