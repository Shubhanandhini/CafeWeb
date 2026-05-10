window.onload = function () {
  showMenu("all");
};

function showMenu(type) {
  let signature = document.querySelector(".SignCoffee");
  let hot = document.querySelector(".HotCoffee");
  let cold = document.querySelector(".ColdCoffee");
  let chocolate = document.querySelector(".Chocolate");

  if (type == "all") {
    signature.style.display = "block";
    hot.style.display = "block";
    cold.style.display = "block";
    chocolate.style.display = "block";
  }

  if (type == "signature") {
    signature.style.display = "block";
    hot.style.display = "none";
    cold.style.display = "none";
    chocolate.style.display = "none";
  }

  if (type == "hot") {
    signature.style.display = "none";
    hot.style.display = "block";
    cold.style.display = "none";
    chocolate.style.display = "none";
  }

  if (type == "cold") {
    signature.style.display = "none";
    hot.style.display = "none";
    cold.style.display = "block";
    chocolate.style.display = "none";
  }

  if (type == "chocolate") {
    signature.style.display = "none";
    hot.style.display = "none";
    cold.style.display = "none";
    chocolate.style.display = "block";
  }
}

function generateBill() {
  let name = document.getElementById("name").value;

  let coffee = document.getElementById("coffeeSelect");
  let coffeeName = coffee.options[coffee.selectedIndex].text;

  let price = coffee.value;

  let qty = document.getElementById("qty").value;

  let total = price * qty;

  alert(
    "Name : " +
      name +
      "\nCoffee : " +
      coffeeName +
      "\nQuantity : " +
      qty +
      "\nTotal : ₹" +
      total,
  );
  document.getElementById("name").value = "";
  document.getElementById("coffeeSelect").selectedIndex = 0;
  document.getElementById("qty").value = "";
}

