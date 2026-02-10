function compute_discount() {
    var budget = Number(document.getElementById('budget').value);
   
    var budgetofproduct = (20 / budget) * 100;

    document.getElementById('output').innerHTML = 'Your discount is ' +  budgetofproduct;
}