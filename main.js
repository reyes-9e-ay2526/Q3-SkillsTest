function register(){

    const admin_Fee = 50.00;
    const ticket_Price = 250.00;

    let quantity = document.getElementById("quantity").value;

    let subtotal = quantity * ticket_Price;

    let total = subtotal + admin_Fee;

    document.getElementById("subtotal").value = subtotal.toFixed(2);
    document.getElementById("total").value = total.toFixed(2);

}