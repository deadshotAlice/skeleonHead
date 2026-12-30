
let H,W,C;
let dots=[];
let img;
let PI = Math.PI;
let random = Math.random;

class dot{
    constructor(){
        this.x = W/4+random()*(W/2);
        this.y = H/2-W/2+random()*W;
        this.v=random()+0.5;
        this.r=random()*2+1.5;

    }
    draw(){
        this.y+=this.r;
        if(this.y>=H){
            this.y=H/2-W/2;
        }
        ctx.fillStyle=ctx.createPattern(C,"no-repeat");
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.r,0,2*Math.PI,false);
        ctx.fill();

    }
}
const Loop=()=>{
    ctx.fillStyle = '#000';
    ctx.fillRect(0,0,W,H);
    C=new OffscreenCanvas(W,H);
    // C.getContext('2d').clearRect(0,0,W,H);
    C.getContext('2d').drawImage(img,0,0,W,H);
    dots.forEach(v=>v.draw());
    requestAnimationFrame(Loop);
}
const init = ()=> {
    H = innerHeight * 0.5;
    W = innerWidth * 0.5;
    document.body.style.margin = 0;
    let c = document.createElement('canvas');
    document.body.appendChild(c);
    c.height = H;
    c.width = W;
    c.style.width = "100vw";
    c.style.height = "100vh";
    c.style.overflow = "hidden";
    c.style.position = "fixed";
    c.style.background = "black";
    ctx = c.getContext("2d");
    let dh = +getComputedStyle(c).height.slice(0, -2);
    let dw = +getComputedStyle(c).width.slice(0, -2);
    c.setAttribute('height', dh * 2);
    c.setAttribute('width', dw * 2);
    img=new Image();
    img.src="skull.jpg";
    for(let i=0;i<500;i++){
        dots.push(new dot());
    }
    Loop();
}
   onload=init;