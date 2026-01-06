// ===== AUTH CHECK =====
if (location.pathname.includes("index.html") && !localStorage.getItem("loggedInUser")) {
    location.href = "login.html";
}

// ===== AUTH =====
function register() {
    let u = regUser.value;
    let p = regPass.value;
    localStorage.setItem(u, p);
    alert("Registered");
    location.href = "login.html";
}

function login() {
    let u = loginUser.value;
    let p = loginPass.value;
    if (localStorage.getItem(u) === p) {
        localStorage.setItem("loggedInUser", u);
        location.href = "index.html";
    } else alert("Invalid login");
}

function logout() {
    localStorage.removeItem("loggedInUser");
    location.href = "login.html";
}

// ===== TEXT EDITOR =====
function format(cmd, val = null) {
    document.execCommand(cmd, false, val);
}

function insertTable() {
    let r = prompt("Rows?");
    let c = prompt("Cols?");
    let t = "<table border='1' width='100%'>";
    for (let i = 0; i < r; i++) {
        t += "<tr>";
        for (let j = 0; j < c; j++) t += "<td>Cell</td>";
        t += "</tr>";
    }
    t += "</table><br>";
    editor.innerHTML += t;
}

function toggleDark() {
    document.body.classList.toggle("dark");
}

function saveText() {
    let blob = new Blob([editor.innerText]);
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "doc.txt";
    a.click();
}

function savePDF() {
    const { jsPDF } = window.jspdf;
    let pdf = new jsPDF();
    pdf.text(editor.innerText, 10, 10);
    pdf.save("doc.pdf");
}

function saveDOC() {
    let blob = new Blob(['<html><body>' + editor.innerHTML + '</body></html>'],
        { type: 'application/msword' });
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "doc.doc";
    a.click();
}

// ===== IMAGE INSERT =====
function insertImage() {
    let f = imageInput.files[0];
    let r = new FileReader();
    r.onload = e => editor.innerHTML += `<img src="${e.target.result}" width="100%">`;
    r.readAsDataURL(f);
}

// ===== CANVA IMAGE EDITOR =====
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
let img = new Image();
let scale = 1, rot = 0;

function loadImage(e) {
    let r = new FileReader();
    r.onload = ev => {
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            draw();
        };
        img.src = ev.target.result;
    };
    r.readAsDataURL(e.target.files[0]);
}

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();
    ctx.translate(canvas.width/2, canvas.height/2);
    ctx.rotate(rot*Math.PI/180);
    ctx.scale(scale, scale);
    ctx.drawImage(img, -img.width/2, -img.height/2);
    ctx.restore();
}

function rotateImage(a){ rot+=a; draw(); }
function resizeImage(v){ scale=v/100; draw(); }

function applyFilter(t){
    ctx.filter = t==="grayscale"?"grayscale(100%)":"brightness(150%)";
    draw();
    ctx.filter="none";
}

function downloadImage(){
    let a=document.createElement("a");
    a.href=canvas.toDataURL();
    a.download="image.png";
    a.click();
}
