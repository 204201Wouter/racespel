//TutorialsPoint. (z.d.)
const canvas = document.getElementById('gl');

// init canvas voor webgl
gl = canvas.getContext('experimental-webgl'); 

const textCanvas = document.getElementById('text');

//W3Schools. (z.d.)
// init canvas voor 2d tekenen
const ctx = textCanvas.getContext("2d");



// input keys waardes

let keys = {
"KeyW":false, // w
"KeyA":false, // a
"KeyS":false, // s
"KeyD":false // d
};

let mouseClicked = false;


// muis beweging detectie
document.addEventListener('mousemove', (e) => {
    if (document.pointerLockElement === canvas) {
        mouseX = e.movementX;
        mouseY = e.movementY;
        xAngle -= mouseY*0.001;
        yAngle += mouseX*0.001;
        if (xAngle > Math.PI*0.5) xAngle = Math.PI*0.5;
        if (xAngle < -Math.PI*0.5) xAngle = -Math.PI*0.5;
    }
});

// muis click detectie
document.addEventListener('click', (e) => {
if (e.button == 0) {  
    mouseClicked = true;
} 
});

//Green, A. (2012, 30 november)
// toets indruk detectie
document.addEventListener('keydown', (e) => {
if (e.code in keys) {
    keys[e.code] = true;
}

});

// toets loslaat detectie
document.addEventListener('keyup', (e) => {
if (e.code in keys) {
    keys[e.code] = false;
}


});

// lijst met all objecten om te renderen
//  const vertices = []


vertices = [...autoVertices, ...groundVertices, ...trackVertices];



// laad texture functie
function newTexture(texture, image) {

let img = new Image();

img.crossOrigin = '';
img.src = `assets/textures/${image}`;

img.onload = function() {

    gl.activeTexture(gl.TEXTURE0);
    
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);

};


}


const grassTexture = gl.createTexture();
newTexture(grassTexture, 'grass.png');

const carTexture = gl.createTexture();
newTexture(carTexture, 'carTexture.png');


const roadTexture = gl.createTexture();
newTexture(roadTexture, 'asfalt.png');




/*
// laad alle textures
const stoneTexture = gl.createTexture();
newTexture(stoneTexture, 'stone_texture.png');



const moonTexture = gl.createTexture();
newTexture(moonTexture, 'moon.png');
const marsTexture = gl.createTexture();
newTexture(marsTexture, 'mars.png');

const crateTexture = gl.createTexture();
newTexture(crateTexture, 'crate.png');

const anvilTexture = gl.createTexture();
newTexture(anvilTexture, 'anvil.png');

const oreTexture = gl.createTexture();
newTexture(oreTexture, 'crystal.png');

const woodTexture = gl.createTexture();
newTexture(woodTexture, 'wood.png');

*/

// maak buffer op gpu voor lijst vertices 
const vertex_buffer = gl.createBuffer();


gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);


gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);


gl.bindBuffer(gl.ARRAY_BUFFER, null);


// vertex shader code
const vertCode =
'attribute vec3 coordinates;' +
'attribute vec2 aTexture;' +
'attribute vec3 aNormal;'+
'varying vec3 vColor;' +
'varying vec2 vTexture;' +
'uniform mat4 projection;'+
'uniform mat4 view;'+
'uniform mat4 model;'+
'uniform vec3 oColor;'+        
'void main() {' +
    ' vColor = oColor* (dot(normalize(mat3(model) * aNormal), normalize(vec3(1.0,0.5,0.0)))*0.5+0.5);'+
   // ' vColor = oColor* (dot(aNormal, normalize(vec3(1.0,0.5,0.0)))*0.5+0.5);'+
    ' vTexture = aTexture;'+
    ' gl_Position = projection*view*model*vec4(coordinates, 1.0);' +
'}';


// compileer vertex shader
const vertShader = gl.createShader(gl.VERTEX_SHADER);

gl.shaderSource(vertShader, vertCode);


gl.compileShader(vertShader);


// fragment shader code
const fragCode = 'precision mediump float;' +
'uniform sampler2D uSampler;' +
'varying vec3 vColor;' +
'varying vec2 vTexture;' +
'void main() {' +
    'gl_FragColor = texture2D(uSampler, vTexture)*vec4(vColor, 1.0);' +
'}';


// compileer fragment shader
const fragShader = gl.createShader(gl.FRAGMENT_SHADER);


gl.shaderSource(fragShader, fragCode); 


gl.compileShader(fragShader);


// maak shader programma
const shaderProgram = gl.createProgram();

gl.attachShader(shaderProgram, vertShader);

gl.attachShader(shaderProgram, fragShader);

gl.linkProgram(shaderProgram);

gl.useProgram(shaderProgram);


// locaties alle uniforms in vertex shader
const pLoc = gl.getUniformLocation(shaderProgram, "projection");
const vLoc = gl.getUniformLocation(shaderProgram, "view");
const mLoc = gl.getUniformLocation(shaderProgram, "model");
const cLoc = gl.getUniformLocation(shaderProgram, "oColor");
//const lLoc = gl.getUniformLocation(shaderProgram, "light");

const uSamplerLoc = gl.getUniformLocation(shaderProgram, "uSampler");
gl.uniform1i(uSamplerLoc, 0);


gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);


// geef locatie aan van alle attributen in lijst vertices en in vertex shader
const coordLoc = gl.getAttribLocation(shaderProgram, "coordinates");

                // locatie,  lengte in indices atribuut, datatype,   lengte vertex, start 
gl.vertexAttribPointer(coordLoc, // locatie attribuut
3,  // aantal items in lijst vertices
gl.FLOAT, // datatype
false,  // of data moet worden genormaliseerd (doet niks bij float)
8 * Float32Array.BYTES_PER_ELEMENT,  // lengte van een vertex
0 // locatie in vertex waar atribuut begint
); 


gl.enableVertexAttribArray(coordLoc);


const normalLoc = gl.getAttribLocation(shaderProgram, "aNormal");


gl.vertexAttribPointer(normalLoc, 3, gl.FLOAT, false, 8 * Float32Array.BYTES_PER_ELEMENT, 3 * Float32Array.BYTES_PER_ELEMENT); 


gl.enableVertexAttribArray(normalLoc);





const textureLoc = gl.getAttribLocation(shaderProgram, "aTexture");


gl.vertexAttribPointer(textureLoc, 2, gl.FLOAT, false, 8 * Float32Array.BYTES_PER_ELEMENT, 6 * Float32Array.BYTES_PER_ELEMENT); 


gl.enableVertexAttribArray(textureLoc);




// maak matrixen
let maxRender = 5000;
let minRender = 1;
let ang = Math.tan((2*40*0.5)*Math.PI/180);
let projMatrix = [0.5/ang, 0 , 0, 0,
                0, 0.5*(canvas.width/canvas.height)/ang, 0, 0,
                0, 0, -(maxRender+minRender)/(maxRender-minRender), -1,
                0, 0, (-2*maxRender*minRender)/(maxRender-minRender), 0 
            ];
let viewMatrix = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
let modelMatrix = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];





// variabelen

let cameraPos = [0, 20, 15];
let front = [0, 0, -1]     
let xAngle = 0;             
let yAngle = Math.PI;
let speed = 1;


