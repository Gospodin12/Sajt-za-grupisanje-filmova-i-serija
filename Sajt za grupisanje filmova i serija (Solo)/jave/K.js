function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}



    class Pitanje {
        constructor(vrs,pit, od1, od2,od3,od4,tac) {
            this.pitanje=pit;
            this.od1=od1;
            this.od2=od2;
            this.od3=od3;
            this.od4=od4;
            this.tacan=tac;
            this.vrs=vrs;
        }
        ispisi()
        {
            document.getElementById("pocetno").innerHTML='<div id="pitanje">\n\
    <center>'+this.pitanje+'</center></div>';
    if(this.od1===this.tacan)
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button id="tacan" value="'+this.od1+'" onclick="odgovor(this)">'+this.od1+'</button></div>';
    else
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button value="'+this.od1+'" onclick="odgovor(this)">'+this.od1+'</button></div>';
    
    
    if(this.od2===this.tacan)
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button id="tacan" value="'+this.od2+'" onclick="odgovor(this)">'+this.od2+'</button></div>';
    else
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button value="'+this.od2+'" onclick="odgovor(this)">'+this.od2+'</button></div>';
    
    if(this.od3===this.tacan)
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button id="tacan" value="'+this.od3+'" onclick="odgovor(this)">'+this.od3+'</button></div>';
    else
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button value="'+this.od3+'" onclick="odgovor(this)">'+this.od3+'</button></div>';
    
    if(this.od4===this.tacan)
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button id="tacan" value="'+this.od4+'" onclick="odgovor(this)">'+this.od4+'</button></div>';
    else
        document.getElementById("pocetno").innerHTML += '<div id="odg"><button value="'+this.od4+'" onclick="odgovor(this)">'+this.od4+'</button></div>';
        }

        Odgovori(x) {
            if(x===this.tacan)
            {
                return true;
            }
            else
            {
                return false;
            }
        }

    };

let p1 = new Pitanje('f','Koje dete VITA KORLEONEA umire u filmu "Kum"?','Fredo','Soni','Majkl','Koni','Soni');
let p2 = new Pitanje('k','Ko je UBICA u knjizi "And then, there were none"?','muž','doktor','lovac','sudija','sudija');
let p3 = new Pitanje('k','Kako se us srpskom prevodu Asterixov druid NIJE zvao','Panoramiks','Čarobniks','Čudomiks','Aspiriniks','Čarobniks');
let p4 = new Pitanje('f','Kako se zove OVAJ lik? <img src="images/link/s.jpg" alt=""/> ','Walter','Jesse','Gus','Mike','Walter');
let p5 = new Pitanje('i','Izbaci uljeza!','Franklin','Niko','Trevor','Majkl','Niko');
let p6 = new Pitanje('k','Koliko ima knjiga GLAVNI serijal HARRY POTTERA"?','8','7','9','6','7');
let p7 = new Pitanje('i','Šta je ARTUR MORGAN?','indijanac','vitez','kauboj','princ','kauboj');
let p8 = new Pitanje('k','Kako glasi ORIGINALNA Hamletova replika?','To be or not to be, that is the question','To be or to be not, that is the question','To be or to be not, the question is now','To be or not to be, the question is now','To be or not to be, that is the question');
let p9 = new Pitanje('k','Kako se zove glavni lik romana "Hajduk Veljko"?','Mirko','Živko','Veljko','Radovan','Veljko');
let p10 = new Pitanje('f','Kad je izašao film *Inception*','2011.','2012','2009','2010','2010');
let p11 = new Pitanje('i','Kako se preziva Joel u igri "The last of us"?','Miller','Drake','Petrović','Morgan','Miller');
let p12 = new Pitanje('f','Ko glumi Tonya Soprana?','Al pacino','James Gandolphini','Michael Imperioli','Bryan Cranston','James Gandolphini');
let p13 = new Pitanje('f','Izbaci ULJEZA!','Titanik','Avatar','Terminator','8. putnik','8. putnik');
let p14 = new Pitanje('i','Šta su glavni likovi igre *Plague Tale*','Brat i sestra','Sin i majka','Muž i žena','Otac i ćerka','Brat i sestra');
let p15 = new Pitanje('i','Koja od ovih igrica NEMA filmsku/TV adaptaciju?','Mortal Kombat','Last of us','Infamous 2','Uncharted','Infamous 2');

let trenutno=p1;
let lista=[];

/*lista.push(p11);
lista.push(p12);
lista.push(p13);
lista.push(p14);
lista.push(p15);*/




function postavi(){
        let l =  lista.length;
        let pod= Math.floor(Math.random() * lista.length);
        lista[pod].ispisi();
        trenutno=lista[pod];
}
let spreman=0;
let red=0;
let poeni=0;
let sve=10;
            var tac = new Audio('images/link/tac.mp3');
                        var gr = new Audio('images/link/gr.mp3');
function odgovor(ovo)
{
    if(spreman===1){console.log("kasno");}
    else{
        
        spreman=1;
        if(trenutno.Odgovori(ovo.value))
        {
            
            tac.play();
            poeni++;
            ovo.style.backgroundColor="green";
        }
        else
        {
            document.getElementById("tacan").style.backgroundColor="green";
           // document.getElementById("container").innerHTML+='<div id="pravac"><center>  '+trenutno.tacan+' </center>  </div>';
            gr.play();
            ovo.style.backgroundColor="red";
        }
        
        index = lista.indexOf(trenutno);
        x = lista.splice(index, 1);
        console.log(lista);
        
        sleep(1000).then(() => {
            red++;
            if(red===sve)
            {
                document.getElementById("container").innerHTML='<div id="rez"><center>'+poeni+'/'+sve+'</center></div>';
                document.getElementById("container").innerHTML+='<div id="pocetno">   \n\
                    <center><button onclick="refr()">Refrešuj</button></center> \n\
                    </div>';
            }
            else{
                postavi();
                spreman=0;
            }
        });
    }
    
    
};
b=0;
function poc()
{
    if(!document.getElementById("f").checked && !document.getElementById("k").checked && !document.getElementById("i").checked )
    {
       if(b===0) {document.getElementById("pocetno").innerHTML+="<center> Mora bar jedno da bude checkirano! </center>"; b=1;    }
    }
    else{
        
        if(document.getElementById("f").checked)
        {
            lista.push(p1); lista.push(p4); lista.push(p10);lista.push(p12);lista.push(p13);
        }
        if(document.getElementById("i").checked)
        {
            lista.push(p5); lista.push(p7); lista.push(p11); lista.push(p14); lista.push(p15);
        }
        if(document.getElementById("k").checked)
        {
            lista.push(p2); lista.push(p3); lista.push(p6); lista.push(p8); lista.push(p9);
        }
        
        var audio = new Audio('images/link/tik.mp3');

          document.getElementById("pocetno").innerHTML='<div id="odbr"> <center>3</center> </div> ';  
          audio.play();
         sleep(1000).then(() => {

             document.getElementById("pocetno").innerHTML='<div id="odbr"> <center>2</center> </div>  '; 
             audio.play();
             sleep(1000).then(() => {

                 document.getElementById("pocetno").innerHTML='<div id="odbr"> <center>1</center> </div>  ';  
                 audio.play();
                 sleep(1000).then(() => {

                    postavi();

                });

             });
         });
     }
     
}
function refr(){
    location.reload();
}

