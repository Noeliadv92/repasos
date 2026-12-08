// Dibuja el icono de la app (PNG) sin librerías: cuaderno con check, fondo azul.
const fs=require('fs'),zlib=require('zlib'),path=require('path');
function png(N,file){const px=Buffer.alloc(N*N*4);const set=(x,y,c)=>{if(x<0||y<0||x>=N||y>=N)return;const i=(y*N+x)*4;px[i]=c[0];px[i+1]=c[1];px[i+2]=c[2];px[i+3]=255};
  const B=[38,67,181],W=[255,255,255],Y=[255,228,92],L=[214,224,245],R=[240,160,160],G=[27,127,80];const s=N/512;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/s,Y_=y/s;let c=B;if((Math.floor(X/32)+Math.floor(Y_/32))%2===0&&false)c=B;
    if(X>110&&X<402&&Y_>86&&Y_<436){c=W;if(Y_>150&&(Y_-150)%46<4)c=L;if(X>150&&X<156)c=R}
    if(X>110&&X<402&&Y_>86&&Y_<120)c=Y;set(x,y,c)}
  // check verde
  const line=(x0,y0,x1,y1,w)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let i=0;i<=n;i++){const cx=x0+(x1-x0)*i/n,cy=y0+(y1-y0)*i/n;for(let dy=-w;dy<=w;dy++)for(let dx=-w;dx<=w;dx++)if(dx*dx+dy*dy<=w*w)set(Math.round((cx+dx)*s),Math.round((cy+dy)*s),G)}};
  line(190,290,245,350,16);line(245,350,345,215,16);
  const raw=Buffer.alloc(N*(N*4+1));for(let y=0;y<N;y++){raw[y*(N*4+1)]=0;px.copy(raw,y*(N*4+1)+1,y*N*4,(y+1)*N*4)}
  const crc=b=>{let c,t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}c=0xffffffff;for(const x of b)c=t[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0};
  const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
  const ih=Buffer.alloc(13);ih.writeUInt32BE(N,0);ih.writeUInt32BE(N,4);ih[8]=8;ih[9]=6;
  fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]))}
const root=path.join(__dirname,'..');for(const n of[180,192,512])png(n,path.join(root,`icon-${n}.png`));console.log('iconos ok');
