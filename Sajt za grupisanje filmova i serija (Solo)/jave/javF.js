//  moveButton.disabled = true; potrebno ti je za kviz
  let pravo=0;
  let pravo2=0;
function move() {
    console.log(3);
  let valter = document.getElementById("pom1");
  let god = document.getElementById("pom2");
  //let container = document.getElementById("container");
  let pos = 0;
  let pas=0;
    let pos2 = 0;
  let pas2=0;
  let inter = setInterval(frame, 3);
  let inter2 = setInterval(frame2, 3);
  
  
  function frame() {
        if(Math.abs(pos+pos2)>330 && Math.abs(pas+pas2)>900 )
        {
            promeni1(); promeni2();
        }
    if(pravo===1){
        if(pas>0 && pos<0)
        {
          pas--;    pas--;  pas--;
          valter.style.left = pas + 'px';
        }
        else if(pas>=465 && pos>=0)
        {
          pos--; pos--;  pos--;
          valter.style.top = pos + 'px';
        }
        else if (pos >350 && pas<465) {
          //clearInterval(inter);
          pas++;    pas++;  pas++;
          valter.style.left = pas + 'px';

        } else if(pos<=350 && pas<=0 ){
          pos++; pos++;  pos++;
          valter.style.top = pos + 'px';
        }
    }
    else
    {
        if(pas<0 && pos>0)
        {
          pos--;    pos--;  pos--;
          valter.style.top = pos + 'px';
        }
        else if(pas>=0 && pos>=350)
        {
          pas--; pas--;  pas--;
          valter.style.left = pas + 'px';
        }
          else if (pos <350 && pas>=465) {
          //clearInterval(inter);
          pos++;    pos++;  pos++;
          valter.style.top = pos + 'px';

        } else if(pos<=0 && pas<465 ){
          pas++; pas++;  pas++;
          valter.style.left = pas + 'px';
        }
    }
  }

  
  function frame2() {
    //console.log(pos,pas,"   ",pos2,pas2);
    if(pravo2===1){

        if(pas2>0 && pos2<0)
        {
          pas2--;    pas2--;  pas2--; pas2--;
          god.style.right = pas2 + 'px';
        }
        else if(pas2>=465 && pos2>=0)
        {
          pos2--; pos2--;  pos2--;  pos2--;
          god.style.bottom = pos2 + 'px';
        }
        else if (pos2 >350 && pas2<465) {
          //clearInterval(inter);
          pas2++;    pas2++;  pas2++; pas2++;
          god.style.right = pas2 + 'px';

        } else if(pos2<=350 && pas2<=0 ){
          pos2++; pos2++;  pos2++; pos2++;
          god.style.bottom = pos2 + 'px';
        }
    }
    else
    {
            if(pas2<=0 && pos2>0)
            {
              pos2--;    pos2--;  pos2--; pos2--;
              god.style.bottom = pos2 + 'px';
            }
            else if(pas2>0 && pos2>=350)
            {
              pas2--; pas2--;  pas2--;  pas2--;
              god.style.right = pas2 + 'px';
            }
            else if (pos2 <350 && pas2>=465) {
              //clearInterval(inter);
              pos2++;    pos2++;  pos2++; pos2++;
              god.style.bottom = pos2 + 'px';

            }else if(pos2<350 && pas2>=0 ){
              pas2++; pas2++;  pas2++; pas2++;
              god.style.right = pas2 + 'px';
            }
        
    }
  }
  
  
  
  
  
  
}


function promeni1()
{
    if(pravo===0) pravo=1;
    else pravo=0;
}
function promeni2()
{
    if(pravo2===0) pravo2=1;
    else pravo2=0;
}
svek=[];


xml=new XMLHttpRequest();

xml.onload = function(){
    console.log(34);
    let xixa = xml.responseXML;
    let xixko = xixa.getElementsByTagName('Movie');
     let xi = xixa.getElementsByTagName('rating');
    console.log(xi.textContent);
    let br=0;
    for(let i of xixko)
    {

            lista=[];
            lista.push(i.children[0].textContent); //0
            lista.push(i.children[1].textContent); //1
            lista.push(i.children[2].textContent); //2
            lista.push(i.children[3].textContent); //3
            lista.push(i.children[4].textContent); //4
            lista.push(i.children[0].getAttribute('runtime')); //5
            lista.push(i.getAttribute('rating')); //6
            lista.push(0); //7
            lista.push(br); //8
            br++;
            lista.push(i.children[5].textContent);
            svek.push(lista);

            
            refresh();
            //console.log(sve);
    }
    console.log(svek);

};
function dodaj1(x)
{
    for(let i of svek)
    {
        if(i[7]===1)
               i[7]=0;
    }
    if(svek[x][9]==="N")
        document.getElementById("skripta").innerHTML='<br>Naziv: '+svek[x][0]+'<br>Zanr: '+svek[x][1]+'<br>Reziser: '+svek[x][2]+'<br>Studio: '+svek[x][3]+'<br>Godina: '
        +svek[x][4]+'<br>Trajanje: '+svek[x][5]+'min<br>Rating: '+svek[x][6] +'<div id="znak">Nema Trejlera</div>';
    else
    {
        document.getElementById("skripta").innerHTML='<br>Naziv: '+svek[x][0]+'<br>Zanr: '+svek[x][1]+'<br>Reziser: '+svek[x][2]+'<br>Studio: '+svek[x][3]+'<br>Godina: '
        +svek[x][4]+'<br>Trajanje: '+svek[x][5]+'min<br>Rating: '+svek[x][6] +'<br><video width="120" height="140" controls><source src="'+svek[x][9]+'" type="video/mp4">\n\
    Your browser does not support the <code>video</code> tag.</video>';
    }

    
   //<button onclick="vrati('+x+')">vrati</button> ';
    svek[x][7]=1;
    refresh();
   }
function refresh()
{
    
    document.getElementById("tab3").innerHTML='<tr><th>Naziv</th><th>Trajanje</th><th>Rating</th>   </tr>';
    for(let i of svek)
    {
        
        if(i[7]===0)
        {
            if(  (document.getElementById("f").checked && i[5]>76)    ||  (document.getElementById("s").checked && i[5]<76) )
                        document.getElementById("tab3").innerHTML+=
                '<tr onClick="dodaj1('+i[8]+')"><td>'+i[0]+'</td><td>'+i[5]+'min</td><td>'+i[6]+'</td></tr>';
        }

    }
}
let s=0;
 
 let pal=0;
function pali()
{
    if( pal===0)
    {
            pal=1;
           document.getElementById("skripta").style.visibility="visible";
    }
    else {
        pal=0;
         document.getElementById("skripta").style.visibility="hidden";
    }


    
    
}
xml.open('GET','xmls/film.xml','false');
xml.send();


