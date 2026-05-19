const ctx = document.getElementById('myChart');

new Chart(ctx, {
    type: 'line',

    data: {
        labels: ['Jun 12','Jun 13','Jun 14','Jun 15','Jun 16','Jun 17','Jun 18'],

        datasets: [{
            label: 'Air Quality Index',

            data: [60,70,78,55,92,84,68],

            borderColor:'#38bdf8',

            backgroundColor:'rgba(56,189,248,0.2)',

            fill:true,

            tension:0.4,

            borderWidth:3,

            pointBackgroundColor:'#38bdf8'
        }]
    },

    options: {

        responsive:true,

        plugins:{
            legend:{
                labels:{
                    color:'white'
                }
            }
        },

        scales:{
            y:{
                ticks:{
                    color:'white'
                },

                grid:{
                    color:'rgba(255,255,255,0.05)'
                }
            },

            x:{
                ticks:{
                    color:'white'
                },

                grid:{
                    color:'rgba(255,255,255,0.05)'
                }
            }
        }
    }
});

/* PARTICLES */

tsParticles.load("tsparticles", {

    particles: {

        number: {
            value: 30
        },

        color: {
            value: "#38bdf8"
        },

        links: {
            enable: true,

            color: "#38bdf8",

            opacity:0.2
        },

        move: {
            enable: true,

            speed: 0.8
        },

        opacity:{
            value:0.4
        },

        size: {
            value: 2
        }
    }

});