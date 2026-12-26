function sizeStage(){
 const app=$('app'),c=getComputedStyle(app);
 const w=app.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);
 const h=app.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom);
 const fw=Math.min(w,h*.526);
 stage.style.width=Math.round(fw)+'px';stage.style.height=Math.round(Math.min(h,fw*2.14))+'px';fieldBox()
}
window.addEventListener('resize',sizeStage);sizeStage()
