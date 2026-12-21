/*window.onbeforeunload = function(){

        

};*/

let abeceda=["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
function nazovi()
{
    document.getElementById('taj').innerHTML="Dobrodosli gospodine/gospodjo <b> "+ document.getElementById('ime').value+ "</b> "
}
function ubaci(x)
{
    console.log(2);
    document.getElementById('krevet').innerHTML='<img  src="'+x.src+'">';
};

function onLog(){
           
    let regX =/^[A-Z]{1}[a-z]* [A-Z]{1}[a-z]*$/;
    let regY =/[A-Za-z0-9]+/;
    let ne=1;
    let ne2=1;
    let sss=1;
    console.log(document.getElementById('loz').value)
    for(let i of document.getElementById('loz').value)
    {   
        
        
 
        let dr=document.getElementById('loz').value.substring(sss,sss+1);
        let tr=document.getElementById('loz').value.substring(sss+1,sss+2);
        
        let prs =abeceda.indexOf(i.toUpperCase());
        let drs =abeceda.indexOf(dr.toUpperCase());
        let trs =abeceda.indexOf(tr.toUpperCase());
       // console.log(prs,drs,trs,i.toUpperCase(), dr.toUpperCase(),tr.toUpperCase() );
        
        if((i-dr===1 && i-tr===2)|| (i-dr===-1 && i-tr===-2) || (i===dr && i===tr)   )
        {
            ne=0;
        }
        if( (( prs-drs===1 && prs-trs===2) || (prs-drs===-1 && prs-trs===-2)) && (prs!==-1 && drs!==-1 && trs!==-1))
        {
            console.log(prs,drs,trs,i.toUpperCase(), dr.toUpperCase(),tr.toUpperCase() ,"ovde se desil");
            ne2=0;
        }
        
        sss++;
    }

   // console.log(regX.test(document.getElementById('ime').value) +'     '+ regY.test(document.getElementById('loz').value));
    console.log(regX.test(document.getElementById('ime').value) , regY.test(document.getElementById('loz').value), ne , document.getElementById('loz').value.length ,ne2 );
    if(regX.test(document.getElementById('ime').value) && regY.test(document.getElementById('loz').value) && ne2 && ne && document.getElementById('loz').value.length>=8 ){
        document.getElementById('log').style.visibility = 'hidden';
        document.getElementById('container').style.visibility = 'visible';
                gra = document.getElementById("error");
                gra.innerHTML = '';
        document.getElementById('boda').style.backgroundColor = 'brown';  
    }
    else{
        gra = document.getElementById("error");
        gra.innerHTML = 'GRESKA';

    }
    namesti();
}
function odLog(){
        document.getElementById('boda').style.backgroundColor = 'white';  
         document.getElementById('container').style.visibility = 'hidden';
         document.getElementById('log').style.visibility = 'visible';
                gr = document.getElementById("error");
                gr.innerHTML = '';
                document.getElementById('boda').style.backgroundImage="none";
    
}

function namesti(){
if(document.getElementById('sela').value==="0") document.getElementById('boda').style.backgroundImage="none";
    if(document.getElementById('sela').value==="1") document.getElementById('boda').style.backgroundImage="url('images/login/aa.jpg')";
        if(document.getElementById('sela').value==="2") document.getElementById('boda').style.backgroundImage="url('images/login/da.jpg')";
    if(document.getElementById('sela').value==="3") document.getElementById('boda').style.backgroundImage="url('images/login/th.jpg')";
    if(document.getElementById('sela').value==="4") document.getElementById('boda').style.backgroundImage="url('images/login/asd.jpg')";

}
function boja()
{
    document.getElementById('container').style.backgroundColor =document.getElementById('boj').value; 
    }
    
function menjaj()
{
    if(document.getElementById('kofa').checked)
        document.getElementById('kov').innerHTML='<img  src="images/login/'+ document.getElementById('kofa').value+'2.png" onmouseover="otvori()">';
    if(document.getElementById('kofa2').checked)
        document.getElementById('kov').innerHTML='<img  src="images/login/'+ document.getElementById('kofa2').value+'2.png" onmouseover="otvori()">';
}
function otvori()
{
    document.getElementById('tabaska').style.visibility = 'visible';
    if(document.getElementById('kofa').checked)
        document.getElementById('kov').innerHTML='<img  src="images/login/'+ document.getElementById('kofa').value+'1.png" onmouseover="otvori()">';
    if(document.getElementById('kofa2').checked)
        document.getElementById('kov').innerHTML='<img  src="images/login/'+ document.getElementById('kofa2').value+'1.png" onmouseover="otvori()">';
}
function zatvori()
{
        document.getElementById('tabaska').style.visibility = 'hidden';
    if(document.getElementById('kofa').checked)
        document.getElementById('kov').innerHTML='<img  src="images/login/'+ document.getElementById('kofa').value+'2.png" onmouseover="otvori()">';
    if(document.getElementById('kofa2').checked)
        document.getElementById('kov').innerHTML='<img  src="images/login/'+ document.getElementById('kofa2').value+'2.png" onmouseover="otvori()">';
}
function otkri()
{
    if(document.getElementById('lozinOrkti').checked)
        document.getElementById('loz').type="text";
    else
        document.getElementById('loz').type="password";
}