
let H,W,C;
let dots=[];
let img;
let PI = Math.PI;
let random = Math.random;

class dot{
    constructor(){
        this.x = W/4+random()*(W/2);
        this.y = H/2-W/2+random()*W;
        this.v=random()*3+2;
        this.r=random()*4+5;

    }
    draw(){
        this.y+=this.r;
        if(this.y>=H){
            this.y=H/2-W/2;
        }

    }
}
const init = ()=>{
    H=innerHeight*0.5;
    W=innerWidth*0.5;
    document.body.style.margin=0;
    let c=document.createElement('canvas');
    document.body.appendChild(c);
    c.height=H;
    c.width=W;
    c.style.width="100vw";
    c.style.height="100vh";
    c.style.overflow="hidden";
    c.style.position="fixed";
    c.style.background="black";
    ctx=c.getContext("2d");
}