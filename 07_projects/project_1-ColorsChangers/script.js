const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body");
const h1 = document.querySelector("h1");
const h2 = document.querySelector("h2");

// button.forEach( (button)=> {
//     console.log(button)
// })

buttons.forEach(function (button) {
  button.addEventListener("click", function (e) {
    // //+++++++++++++++ if Method +++++++++++++++++++++++
    // if (e.target.id === 'grey') {
    //     body.style.backgroundColor = e.target.id;
    //     e.target.style.cursor = 'pointer'
    //     h1.style.color = 'white'
    //     h2.style.color = 'white'
    // }
    // if (e.target.id === 'white') {
    //     body.style.backgroundColor = e.target.id;
    //     e.target.style.cursor = 'pointer'
    //     h1.style.color = 'blue'
    //     h2.style.color = 'blue'
    // }
    // if (e.target.id === 'blue') {
    //     body.style.backgroundColor = e.target.id;
    //     e.target.style.cursor = 'pointer'
    //     h1.style.color = 'yellow'
    //     h2.style.color = 'yellow'
    // }
    // if (e.target.id === 'yellow') {
    //     body.style.backgroundColor = e.target.id;
    //     e.target.style.cursor = 'pointer'
    //     h1.style.color = 'grey'
    //     h2.style.color = 'grey'
    // }

    //+++++++++++++++++ Switch Method ++++++++++++++
    //     switch (e.target.id) {
    //         case 'grey':
    //             body.style.backgroundColor = e.target.id;
    //             h1.style.color = 'white';
    //             h2.style.color = 'white';
    //             break;
    //             case 'white':
    //                 body.style.backgroundColor = e.target.id;
    //                 h1.style.color = 'blue';
    //                 h2.style.color = 'blue';
    //             break;
    //         case 'blue':
    //             body.style.backgroundColor = e.target.id;
    //             h1.style.color = 'yellow'
    //             h2.style.color = 'yellow'
    //             break;
    //         case 'yellow':
    //             body.style.backgroundColor = e.target.id;
    //             h1.style.color = 'grey'
    //             h2.style.color = 'grey'
    //             break;

    //         default:
    //             break;
    //     }


    //++++++++++++++++++++ Object Mapping (Best & Clean) ++++++++++++++++++
    const colors = {
      grey: { bg: "grey", h1: "white", h2: "white" },
      white: { bg: "white", h1: "blue", h2: "blue" },
      blue: { bg: "blue", h1: "yellow", h2: "yellow" },
      yellow: { bg: "yellow", h1: "grey", h2: "grey" },
    };

    if (colors[e.target.id]) {
      body.style.backgroundColor = colors[e.target.id].bg;
      e.target.style.cursor = "pointer";
      h1.style.color = colors[e.target.id].h1;
      h2.style.color = colors[e.target.id].h2;
    }
    
  });
});
