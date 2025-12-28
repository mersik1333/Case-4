function getValues() {
    const a = document.getElementById("num1").value;
    const b = document.getElementById("num2").value;

    if (isNaN(a) || isNaN(b) || a.trim() === "" || b.trim() === "") {
        return { error: "Ошибка: введите корректные числа!" };
    }

    return { a: Number(a), b: Number(b) };
}

document.getElementById("sum").onclick = function () {
    const v = getValues();
    result.innerText = v.error ? v.error : v.a + v.b;
};

document.getElementById("diff").onclick = function () {
    const v = getValues();
    result.innerText = v.error ? v.error : v.a - v.b;
};

document.getElementById("mult").onclick = function () {
    const v = getValues();
    result.innerText = v.error ? v.error : v.a * v.b;
};

document.getElementById("div").onclick = function () {
    const v = getValues();
    if (v.error) {
        result.innerText = v.error;
        return;
    }
    if (v.b === 0) {
        result.innerText = "Ошибка: деление на ноль!";
        return;
    }
    result.innerText = v.a / v.b;
};
