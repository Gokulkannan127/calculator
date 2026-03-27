function add(val) {
document.getElementById("screen").value += val;
}
function result() {
try {
document.getElementById("screen").value =
eval(document.getElementById("screen").value);
} catch {
alert("Error");
}
}
function clearScreen() {
    document.getElementById("screen").value = "";
}
