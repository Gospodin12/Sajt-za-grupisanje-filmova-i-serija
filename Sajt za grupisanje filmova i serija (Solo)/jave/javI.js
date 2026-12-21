
let svek=[];
kon=[];

xml=new XMLHttpRequest();

xml.onload = function(){
    console.log(34);
    let xixa = xml.responseXML;
    let xixko = xixa.getElementsByTagName('game');
    
    
    let br=0;
    for(let i of xixko)
    {
            k=[];
            lista=[];
            lista.push(i.children[0].textContent);
            lista.push(i.children[1].textContent);
            
            xi= i.children[2].getElementsByTagName('console');
            for(let i of xi )
            {
                k.push(i.textContent);
                if(!kon.includes(i.textContent))
                    kon.push(i.textContent);

            }
            
            lista.push(k);
            lista.push(i.children[3].textContent);
            lista.push(i.children[4].textContent);
            lista.push(i.children[5].textContent);
            lista.push(i.children[6].textContent);
            lista.push(0); //7
            lista.push(br);
            lista.push(i.children[7].textContent);
            br++;
            svek.push(lista);

            

            //console.log(sve);
    }
    
                    document.getElementById("konzol").innerHTML+='<option value="sve">sve</option>';
    for(let i of kon)
        document.getElementById("konzol").innerHTML+='<option value="'+i+'">'+i+'</option>';
    
    brojka=0;
    refresh(0);
    dodaj1(0,this);
    console.log(svek);
        console.log(kon);


};
function dodaj1(x,y)
{   //
    console.log(svek.length)
    if(x<0)
    {  if((brojka<svek.length-1 || y===-1 )&& ( brojka>0  ||y===1      ))  
        {
            brojka=brojka+y ; 
            while(svek[brojka][7]!==0) 
                brojka=brojka+y; 


        }  
        x=brojka;
    }
    
    else brojka=x;
    console.log(x,brojka);
    document.getElementById("sk").innerHTML='<br>Izdavac: '+svek[x][0]+'<br>Naziv: '+svek[x][1]+'<br>Konzole: '+svek[x][2]+'<br>Zanr: '+svek[x][3]+'<br>Cena: '
    +svek[x][4]+'$<br>Datum: '+svek[x][5];
    document.getElementById("poster").innerHTML='<img src = "'+svek[x][9]+'" alt = "" / >';
    svek[x][6]=1;
   // document.getElementById("dugmad").innerHTML='<button onclick="kupi('+x+')">uzmi</button>          <button onclick="vrati('+x+')">vrati</button>';
    refresh(x);
   }
let brojka=0;
function refresh(x)
{   
    console.log(document.getElementById("konzol").value);
    document.getElementById("tab2").innerHTML='<tr><th>Naziv</th><th>Izdavac</th><th>Konzola</th>   </tr>';
    for(let i of svek)
    {
        let st=0
        for(let j of i[2])
        {
           if(j=== document.getElementById("konzol").value ) st=1;
        }
        
        if(document.getElementById("konzol").value==="sve" || st)
        {
            i[7]=0;
            if(i[8]===x )
            {
                    document.getElementById("tab2").innerHTML+=
                            '<tr id="tara" onclick=dodaj1('+i[8]+',this)><td>'+i[0]+'</td><td>'+i[1]+'</td><td>'+ i[2]+'</td></tr>';
 
            }
            
            else    
                document.getElementById("tab2").innerHTML+=
                        '<tr  onclick=dodaj1('+i[8]+',this)><td>'+i[0]+'</td><td>'+i[1]+'</td><td>'+ i[2]+'</td></tr>';
        }
        else
        {
            i[7]=1;
        }
    }
}
let s=0;


xml.open('GET','xmls/igre.xml','false');
xml.send();
let pare=0;
function kupi()
{
    x=brojka;
    console.log(svek[x][4]);
    pare=pare+parseFloat(svek[x][4]);
    document.getElementById("pare").innerHTML=pare.toFixed(2)+"$";
}

