
document.getElementById("addmoney").addEventListener("click", function (e) {
  e.preventDefault();

  const bank = document.getElementById("bank").value;
  const accountNumber = document.getElementById("account-number").value;
  const amount = parseInt(document.getElementById("add-ammount").value);
  const pin = document.getElementById("add-pin").value;
    if(accountNumber.length<11){
        alert("Please provide valid account number")
        return;
    }
  const currentBalance = parseInt(document.getElementById("available-balance").innerText);
  const newBalance = currentBalance + amount;

  document.getElementById("available-balance").innerText = newBalance;
});
