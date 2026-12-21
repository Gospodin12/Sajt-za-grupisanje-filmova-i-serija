
svek=[];


xml=new XMLHttpRequest();

xml.onload = function(){
    console.log(34);
    let xixa = xml.responseXML;
    let xixko = xixa.getElementsByTagName('book');
    
    
    let br=0;
    for(let i of xixko)
    {

            lista=[];
            lista.push(i.children[0].textContent);
            lista.push(i.children[1].textContent);
            lista.push(i.children[2].textContent);
            lista.push(i.children[3].textContent);
            lista.push(i.children[4].textContent);
            lista.push(i.children[5].textContent);
            lista.push(0);
            lista.push(br);
            br++;
            svek.push(lista);

            
            refresh()
            //console.log(sve);
    }
    console.log(svek);

};
function dodaj1(x)
{
    for(let i of svek)
    {
        if(i[6]===1)
               i[6]=0;
    }
    
    document.getElementById("titule").innerHTML='Autor: <br> Naziv: <br>Zanr: <br> Cena: <br>Datum: <br>Deskripcija: <br>';
 
    
    document.getElementById("skripta").innerHTML='<br>'+svek[x][0]+'<br>'+svek[x][1]+'<br>'+svek[x][2]+'<br>'+svek[x][3]+'<br>'
    +svek[x][4]+'<br>'+svek[x][5];
    svek[x][6]=1;
    document.getElementById("dugmad").innerHTML='<button onclick="kupi('+x+')">uzmi</button>          <button onclick="vrati('+x+')">vrati</button>';
    refresh();
   }
function refresh()
{

    
    document.getElementById("tab1").innerHTML='<tr><th>Naziv</th><th>Autor</th><th>Dodaj</th>   </tr>';
    for(let i of svek)
    {
        re=new RegExp('^'+document.getElementById("text").value.toLowerCase());
      
        if(i[6]===0 &&  re.test(i[1].toLowerCase()))
        document.getElementById("tab1").innerHTML+=
                '<tr><td>'+i[1]+'</td><td>'+i[0]+'</td><td><button onClick="dodaj1('+i[7]+')">dodaj</button></td></tr>';
    }
}
let s=0;
function kupi(x)
{
    
    svek[x][6]=2;
     document.getElementById("skripta").innerHTML='';
         document.getElementById("titule").innerHTML="";
    document.getElementById("dugmad").innerHTML='';
    
    if(s%5===0)
        document.getElementById("polica").innerHTML+='<div id="knjiga" style="background-color: blue"></div>';
    if(s%5===1)
        document.getElementById("polica").innerHTML+='<div id="knjiga" style="background-color: orange"></div>';
        if(s%5===2)
        document.getElementById("polica").innerHTML+='<div id="knjiga" style="background-color: green"></div>';
           
        if(s%5===3)
        document.getElementById("polica").innerHTML+='<div id="knjiga" style="background-color: purple"></div>';
               if(s%5===4)
        document.getElementById("polica").innerHTML+='<div id="knjiga" style="background-color: gray"></div>';
           
    refresh();
    s++;
}
function vrati(x)
{
    svek[x][6]=0;
     document.getElementById("skripta").innerHTML='';
    document.getElementById("dugmad").innerHTML='';
        document.getElementById("titule").innerHTML="";
    refresh();
}
xml.open('GET','xmls/knjige.xml','false');
xml.send();


