$("button").click(function () {

    setTimeout(randi,800)
    var audio = new Audio('./files/dice.mp3');
    audio.play(); 

    $(".diceimg").fadeOut();

    console.log("clicked");

}); 

function randi(){
    var num = (Math.random() * 6)+1;
    var filenum = Math.floor(num);


    $(".diceimg").attr("src",`./files/${filenum}.png`);
    $(".diceimg").fadeIn();
    console.log("success");
}