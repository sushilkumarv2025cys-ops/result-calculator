document.getElementById("btn").onclick = function() {

    let name = document.getElementById("name").value;
    let cls = document.getElementById("class").value;

    let m1 = parseFloat(document.getElementById("mark1").value);
    let m2 = parseFloat(document.getElementById("mark2").value);
    let m3 = parseFloat(document.getElementById("mark3").value);
    let m4 = parseFloat(document.getElementById("mark4").value);
    let m5 = parseFloat(document.getElementById("mark5").value);

 
    let total = m1 + m2 + m3 + m4 + m5;
    let avg = total / 5;

    alert(
        "Name: " + name +
        "\nClass: " + cls +
        "\nTotal Marks: " + total +
        "\nAverage: " + avg
    );
}
 
