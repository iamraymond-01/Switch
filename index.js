
function onLight(){
            let light = document.getElementById('bulb')
            if(light.style.filter == 'grayscale(100%)'){
                document.getElementById('bulb').style.filter = 'grayscale(0%)'
                document.getElementById('but').innerText = 'Switch off'
            } else {
                document.getElementById('bulb').style.filter = 'grayscale(100%)'
                document.getElementById('but').innerText = 'Switch on'
            }
        }