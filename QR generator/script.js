let btn=document.querySelector("#btn");
let img=document.querySelector("#img");
    

btn.addEventListener("click",()=>{
    let name=document.querySelector("#input").value;
    document.querySelector("#input").value='';

    img.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${name}`;
    console.log(name);
    document.querySelector("#div2").innerHTML="<button id='btn2'>New</button>";
    let btn2=document.querySelector("#btn2");
    New(btn2);
    

});


function New(btn2){


    btn2.addEventListener("click",()=>{
img.src="";
    });
}


