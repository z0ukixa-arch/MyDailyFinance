//ตัวแปร
let income = 0;
let expense = 0;

//ปุ่มบันทึก
document.getElementById("financeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // รับค่าจากแบบฟอร์ม
    let title = document.getElementById("title").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (amount <= 0) {
        alert("กรุณากรอกจำนวนเงินให้ถูกต้อง");
        return;
    }

    // ตรวจสอบประเภทและบวกยอดเงิน
    if (type === "income") {
        income = income + amount;
    } else {
        expense = expense + amount;
    }

    //เงินคงเหลือ
    let balance = income - expense;

    // แสดงยอดเงินบนหน้าเว็บ
    document.getElementById("income").innerText = income + " บาท";
    document.getElementById("expense").innerText = expense + " บาท";
    document.getElementById("balance").innerText = balance + " บาท";

    // เพิ่มรายการลงในตาราง
    let table = document.getElementById("list");
    let row = table.insertRow();

    row.insertCell(0).innerText = title;
    row.insertCell(1).innerText = type === "income" ? "รายรับ" : "รายจ่าย";
    row.insertCell(2).innerText = amount + " บาท";

    // ล้างข้อมูลในแบบฟอร์ม
    document.getElementById("financeForm").reset();
});
