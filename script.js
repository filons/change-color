const bouton=document.getElementById("couleur");
const code=document.getElementById("code-couleur");

bouton.addEventListener("click",function(){
    let R=Math.floor(Math.random()*256);
    let G=Math.floor(Math.random()*256);
    let B=Math.floor(Math.random()*256);
    document.body.style.backgroundColor="rgb("+R+","+G+","+B+")";
    code.innerHTML="rgb("+R+","+G+","+B+")";
});
