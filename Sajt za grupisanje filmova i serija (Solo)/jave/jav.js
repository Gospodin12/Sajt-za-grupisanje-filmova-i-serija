




function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
let men=0;
function menjaj()
{

    var audio = new Audio('images/k.mp3');
    audio.play();
    if(men>=11) document.getElementById("sl").src="images/glav/dug4.png";
    else document.getElementById("sl").src="images/glav/dug3.png";
    sleep(200).then(() => {
      // do what you want

    console.log(21341);
    if(men%3===0)
    {
            console.log(men);
        document.getElementById("film").innerHTML='            <video width="320" height="180" controls>\n\
                <source src="images/glav/9convert.com - Marvels SpiderMan 2  PlayStation Showcase 2021 Reveal Trailer  PS5.mp4" type="video/mp4">\n\
                Your browser does not support the <code>video</code> tag.\n\
            </video> \n\
                <img id="sl"  src="images/glav/dug.png" onClick="menjaj()" alt=""/>';
    }

    if(men%3===1)
        document.getElementById("film").innerHTML='        <video width="320" height="180" controls> \n\
                <source src="images/glav/The Last of Us (HBO) Teaser Trailer HD.mp4" type="video/mp4"> \n\
                Your browser does not support the <code>video</code> tag. \n\
            </video>\n\
                <img id="sl"  src="images/glav/dug.png" onClick="menjaj()" alt=""/>';
    if(men%3===2)
    {
        document.getElementById("film").innerHTML='<video id="vid" width="320" height="180" controls > \n\
                <source src="images/glav/9convert.com - Transformers Rise of the Beasts  Official Trailer 2023 Movie.mp4" type="video/mp4"> \n\
                Your browser does not support the <code>video</code> tag.\n\
 </video> \n\
                <img id="sl"  src="images/glav/dug.png" onClick="menjaj()" alt=""/>';

    }
        if(men>=11) document.getElementById("sl").src="images/glav/dug2.png";
    men++;
        });
    
}