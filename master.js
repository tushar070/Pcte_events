var video= document.getElementById('bgvideo');
video.playbackRate=0.7;

const event = new Date("2025-10-02T00:00:00").getTime();
      let countdown = setInterval(function () {
        let now = new Date().getTime();
        let difference = event - now;

        let days = Math.floor(difference / (1000 * 60 * 60 * 24));
        let hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((difference % (1000 * 60)) / 1000);

        if (difference <= 0) {
          clearInterval(countdown);
          document.getElementById("text").innerHTML = "Event has started";
          return;
        }

        document.getElementById("text").innerHTML = `<div class="upcomingevents"> 
    <div class="timebox">
        <div class="boxtop">${days}</div>
        <div class="boxbottom">days</div>
      </div>
      <div class="colon">:</div>
      <div class="timebox">
        <div class="boxtop">${hours}</div>
        <div class="boxbottom">hours</div>
      </div>
      <div class="colon">:</div>

      <div class="timebox">
        <div class="boxtop">${minutes}</div>
        <div class="boxbottom">minutes</div>
      </div>
      <div class="colon">:</div>

      <div class="timebox">
        <div class="boxtop">${seconds}</div>
        <div class="boxbottom">seconds</div>
      </div>
    </div>`;
      }, 1000);