

let xml = new XMLHttpRequest();



xml.onload = function()
{
    let x= xml.responseXML;
    let y= x.getElementsByTagName("book");
    for(let i of y)
    {
        console.log(i.children[0].textContent);
        
    }
    let r=new RegExp("asd");
    console.log(r)
    };
    
xml.open('GET','knjige.xml','false');
xml.send();