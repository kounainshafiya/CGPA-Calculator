function calculateCGPA(){

let dsa = Number(document.getElementById("dsa").value);
let dsaCredit = Number(document.getElementById("dsaCredit").value);

let oop = Number(document.getElementById("oop").value);
let oopCredit = Number(document.getElementById("oopCredit").value);

let math = Number(document.getElementById("math").value);
let mathCredit = Number(document.getElementById("mathCredit").value);

let web = Number(document.getElementById("web").value);
let webCredit = Number(document.getElementById("webCredit").value);

let totalPoints =
(dsa*dsaCredit)+
(oop*oopCredit)+
(math*mathCredit)+
(web*webCredit);

let totalCredits =
dsaCredit+
oopCredit+
mathCredit+
webCredit;

let cgpa = totalPoints/totalCredits;

document.getElementById("result").innerHTML =
"Your CGPA is : " + cgpa.toFixed(2);
}
function clearResult(){

document.getElementById("result").innerHTML = "";
}