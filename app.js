var totalBudget = 0;
function setBudget() {
   var amount = document.getElementById('amount').value
    document.getElementById('Budget').innerHTML = amount;
    document.getElementById('Balance').innerHTML= amount

    totalBudget = document.getElementById("totalAmount").value
     document.getElementById("budget").innerHTML = totalBudget;



}

function Total_amount(){
     
}
function checkAmount() {
   var title = document.getElementById("title").value
   var cost = document.getElementById("cost").value
   document.getElementById('Expenses').innerHTML=cost;

   document.getElementById("tableData").innerHTML +=
"<tr><td>" + title + "</td><td>" + cost + "</td><td><button onclick='editRow(this)'><i class='fa-solid fa-pen-to-square'></i></button> <button onclick='deleteRow(this)'><i class='fa-solid fa-trash'></i></button></td></tr>";
   
   
    
    
}