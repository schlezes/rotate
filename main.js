//  rotate div around center
//  this works
// div style transform will only work
// if we concat the angle as string
// and pass to div style property
/*global
    window
    getComputedStyle
*/
// var p = [3, 1, 3];
// var p = [81, 3, 2, 0.4, 0.5, 1, 3, 1, 64];
// var p = [81, 9, 36];
// var p = [1, 3, 2, 4, 0.5, 5, 3, 1, 5, 0.5, 1, 3, 5, 0.5, 5];
// var p = [1, 1.3, 12, 16];
// var p = [9, 13, 12, 14, 10, 14, 15, 17, 15];
// var p = [9, 3, 9];
var p = [1, 10.5625, 11, 12, 13, 14, 15, 20, 16, 1];
// var p = [9, 10.5625, 11, 12, 13, 14, 15, 20, 16, 17, 18, 19, 14, 20, 21, 22, 23, 24, 15, 14, ,20, 21, 22, 23, 24, 25, 26, 20];
// var p = [28, 29, 30, 32, 35, 37, 38, 39, 45, 47, 48, 49, 50];
var div = {};
var canvas = {};
var rotate = "rotate";
var putHere = {};
1;
var cent = function () {
    "use strict";
    var xyz = document.body.clientWidth;
    console.log(xyz);
    return xyz;
};
function makeDiv() {
    "use strict";
    putHere = document.getElementById("body");
    div = document.createElement("div");
    div.style.left = cent() / 2 - 50 + "px";
    div.id = "container";
    putHere.appendChild(div);
}
function makeCanvas() {
    "use strict";
    putHere = document.getElementById("body");
    canvas = document.createElement("canvas");
    canvas.style.left = cent() / 2 - 50 + "px";
    canvas.id = "overlay";
    canvas.setAttribute('width', 100);
    canvas.setAttribute('height', 100);
    putHere.appendChild(canvas);
}
function makeCircle() {
    "use strict";
    var c = canvas.getContext("2d");
    var radius = 50;
    c.strokeStyle = "green";
    c.beginPath();
    c.arc(50, 50, radius, 0, 2 * Math.PI, false); //  (x, y, radius, start,
    c.stroke();
}
var timer;
var degree = "deg";
var x = 0;
var phi;
var lastPhi;
// want counter clock-wise rotation on less angle
var getAngle = function () {
    "use strict";
    phi = ((Math.sqrt(p[x]) * 180) - 225) % 360;
    console.log(phi);
    return phi;
};
function organizeDiv() {
    "use strict";
    var angle = rotate + "(" + getAngle() + degree + ")";
    console.log(angle);
    div.style.transform = angle;
    x = x + 1;
    if (x > p.length - 1) {
        clearInterval(timer);
    }
}
function wait() {
    "use strict";
    timer = window.setInterval(organizeDiv, 1500);
}
//  adjust section property width to match canvas property center
//  get the existing left property
//  compare to resize property
//  adjust property to new setting
function adjust() {
    "use strict";
    var xyz = document.body.clientWidth; // get the new size
    var a = document.getElementById('container');
    var c = window.parseInt(getComputedStyle(a, null).left, 10); // get existing
    var b = document.getElementById("overlay");
    // var d = window.parseInt(getComputedStyle(b).left, 10);
    if (xyz !== c) {
        a.style.left = xyz / 2 - 50 + "px";
        b.style.left = xyz / 2 - 50 + "px";
    }
    else {
        return;
    }
    console.log(a.style.left);
    console.log(b.style.left);
}
// begin program flow
makeDiv();
makeCanvas();
makeCircle();
wait();
// window.onresize = adjust;
window.addEventListener("resize", adjust);
//  end program flow
