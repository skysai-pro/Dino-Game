window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  (function(){

    let canJump = true;

    window.onkeydown = function(e){

        if(e.code === "Space"){

            e.preventDefault();

            if(!canJump) return;
            canJump = false;

            let dino = document.querySelector("[data-acc-text='DinoGif']");
            if(!dino) return;

            // get current position
            let startTop = dino.offsetTop;

            // jump UP (top position instead of transform)
            dino.style.transition = "top 0.25s ease-out";
            dino.style.position = "absolute";
            dino.style.top = (startTop - 120) + "px";

            // come DOWN
            setTimeout(() => {
                dino.style.top = startTop + "px";

                setTimeout(() => {
                    canJump = true;
                }, 50);

            }, 250);

        }

    };

})();
}

window.Script2 = function()
{
  (function(){

    let player = GetPlayer();

    // STOP old loop if any (important for restart)
    if(window.scoreLoop){
        clearInterval(window.scoreLoop);
    }

    window.scoreLoop = setInterval(function(){

        // STOP if game over
        if(player.GetVar("GameOver") === true){
            clearInterval(window.scoreLoop);
            window.scoreLoop = null;
            return;
        }

        let score = player.GetVar("Score");
        player.SetVar("Score", score + 1);

    }, 1000);

})();
}

window.Script3 = function()
{
  setInterval(function(){

    let player = document.querySelector("[data-acc-text='DinoGif']");
    let cactus = document.querySelector("[data-acc-text='Cactus']");

    if(!player || !cactus) return;

    let p = player.getBoundingClientRect();
    let c = cactus.getBoundingClientRect();

    let hit =
        p.left < c.right &&
        p.right > c.left &&
        p.top < c.bottom &&
        p.bottom > c.top;

    if(hit){

        let story = GetPlayer();
        story.SetVar("GameOver", true);

        // STOP SCORE IMMEDIATELY
        if(window.scoreLoop){
            clearInterval(window.scoreLoop);
            window.scoreLoop = null;
        }

    }

}, 100);
}

window.Script4 = function()
{
  if(window.scoreLoop){
    clearInterval(window.scoreLoop);
    window.scoreLoop = null;
}
}

};
