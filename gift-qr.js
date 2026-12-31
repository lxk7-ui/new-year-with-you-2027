(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports=factory(require('./vendor/qrcode-generator.js'));
  else root.GiftQR=factory(root.qrcode);
})(typeof globalThis!=='undefined'?globalThis:this, function(qrcode) {
  'use strict';
  function makeMatrix(text) {
    if (typeof qrcode!=='function') throw new Error('二维码模块未加载');
    if(typeof text!=='string'||!/^https?:\/\//.test(text))throw new Error('链接无效');
    let last;
    for (const ecc of ['M','L']) {
      try {
        const qr=qrcode(0,ecc);qr.addData(text,'Byte');qr.make();
        const size=qr.getModuleCount();
        return {size,ecc,dark:(row,col)=>qr.isDark(row,col)};
      } catch(error) {last=error;}
    }
    throw new Error('内容较长，二维码容量不足，请复制专属链接或缩短部分文案。');
  }
  function render(text) {
    const matrix=makeMatrix(text),border=4,scale=Math.max(5,Math.floor(1024/(matrix.size+border*2)));
    const canvas=document.createElement('canvas');canvas.width=canvas.height=(matrix.size+border*2)*scale;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#111';
    for(let row=0;row<matrix.size;row++)for(let col=0;col<matrix.size;col++)if(matrix.dark(row,col))ctx.fillRect((col+border)*scale,(row+border)*scale,scale,scale);
    return {png:canvas.toDataURL('image/png'),modules:matrix.size,ecc:matrix.ecc,pixels:canvas.width};
  }
  return {makeMatrix,render};
});
