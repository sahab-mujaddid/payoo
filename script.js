document.getElementById("loginbutton").addEventListener("click", function(e) {
    e.preventDefault();
    const mobilenumber = 123456789;
    const pinnumber = 1234;
    const mobilenumberValue = document.getElementById("mobile-number").value;
    const mobilenumberValueConverted = parseInt(mobilenumberValue);
    const pinnumberValue = document.getElementById("pin-number").value;
    const pinnumberValueConverted = parseInt(pinnumberValue);

    if(mobilenumberValueConverted === mobilenumber && pinnumberValueConverted === pinnumber){
        window.location.href="./home.html"
    }
    else{
        alert("Invalid credential")
    }
});